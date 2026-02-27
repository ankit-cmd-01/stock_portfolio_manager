import math

from django.core.paginator import Paginator
from django.db.models import Q
from django.shortcuts import get_object_or_404
from rest_framework.response import Response
from rest_framework.views import APIView

from .models import Portfolio, Stock
from .serializers import PortfolioSerializer
from eda.analysis import get_stock_detail


class PortfolioListView(APIView):
    def get(self, request):
        portfolios = Portfolio.objects.filter(user=request.user).prefetch_related("stocks")
        serializer = PortfolioSerializer(portfolios, many=True)
        return Response(serializer.data)


class PortfolioAnalysisView(APIView):
    def get(self, request, pk):
        portfolio = get_object_or_404(Portfolio, pk=pk, user=request.user)
        stocks_qs = portfolio.stocks.all().order_by("-opportunity_score", "stock_name")

        search = request.query_params.get("search", "").strip()
        if search:
            stocks_qs = stocks_qs.filter(
                Q(stock_name__icontains=search) | Q(ticker__icontains=search)
            )

        page_size_raw = request.query_params.get("page_size", 20)
        page_raw = request.query_params.get("page", 1)

        try:
            page_size = int(page_size_raw)
        except (TypeError, ValueError):
            page_size = 20
        page_size = max(1, min(page_size, 100))

        try:
            page = int(page_raw)
        except (TypeError, ValueError):
            page = 1
        page = max(1, page)

        paginator = Paginator(stocks_qs, page_size)
        page_obj = paginator.get_page(page)
        stocks = [
            {
                "id": stock.id,
                "stock_name": stock.stock_name,
                "ticker": stock.ticker,
                "pe_ratio": round(stock.pe_ratio, 2) if stock.pe_ratio is not None else None,
                "discount_level": (
                    round(stock.discount_level, 2) if stock.discount_level is not None else None
                ),
                "opportunity_score": (
                    round(stock.opportunity_score, 2)
                    if stock.opportunity_score is not None
                    else None
                ),
            }
            for stock in page_obj.object_list
        ]

        return Response({
            "portfolio_id": portfolio.id,
            "portfolio_name": portfolio.name,
            "sector": portfolio.sector,
            "stocks": stocks,
            "total_stocks": paginator.count,
            "total_pages": paginator.num_pages,
            "page": page_obj.number,
            "page_size": page_size,
        })


class StockDetailView(APIView):
    def get(self, request, pk):
        stock = get_object_or_404(Stock, pk=pk, portfolio__user=request.user)
        detail_data = get_stock_detail(stock.ticker)
        dates = detail_data.get("dates", [])
        prices = detail_data.get("price", [])

        pe_value = round(stock.pe_ratio, 2) if stock.pe_ratio is not None else None
        discount_value = (
            round(stock.discount_level, 2) if stock.discount_level is not None else None
        )
        opportunity_value = (
            round(stock.opportunity_score, 2)
            if stock.opportunity_score is not None
            else None
        )

        pe_history = [pe_value for _ in dates]
        discount_history = []
        opportunity_history = []

        rolling_high = None
        for price in prices:
            if price is None or (isinstance(price, float) and math.isnan(price)):
                discount_history.append(None)
                opportunity_history.append(None)
                continue

            rolling_high = price if rolling_high is None else max(rolling_high, price)
            if rolling_high and rolling_high > 0:
                discount = ((rolling_high - price) / rolling_high) * 100
                discount = round(discount, 2)
            else:
                discount = None
            discount_history.append(discount)

            if pe_value is not None and discount is not None:
                opportunity = round((discount / (pe_value + 1)) * 100, 2)
            else:
                opportunity = None
            opportunity_history.append(opportunity)

        if discount_value is None and discount_history:
            valid_discount = [value for value in discount_history if value is not None]
            if valid_discount:
                discount_value = valid_discount[-1]

        if opportunity_value is None and opportunity_history:
            valid_opp = [value for value in opportunity_history if value is not None]
            if valid_opp:
                opportunity_value = valid_opp[-1]

        return Response({
            "stock_info": {
                "id": stock.id,
                "stock_name": stock.stock_name,
                "ticker": stock.ticker,
                "pe_ratio": pe_value,
                "discount_level": discount_value,
                "opportunity_score": opportunity_value,
                "price": prices[-1] if prices else None,
            },
            "historical_data": {
                "dates": dates,
                "pe_history": pe_history,
                "discount_history": discount_history,
                "opportunity_history": opportunity_history,
            },
        })
