import yfinance as yf
import pandas as pd
from datetime import datetime, timedelta


def get_sector_analysis(stocks_queryset):

    results = []

    for stock in stocks_queryset:
        ticker = yf.Ticker(stock.ticker)
        info = ticker.info

        pe = info.get("trailingPE", 0)
        current_price = info.get("currentPrice", 0)
        high_52 = info.get("fiftyTwoWeekHigh", 0)

        if pe and current_price and high_52:

            discount = ((high_52 - current_price) / high_52) * 100
            opportunity = (discount / (pe + 1)) * 100

            results.append({
                "id": stock.id,
                "stock_name": stock.stock_name,
                "ticker": stock.ticker,
                "pe_ratio": round(pe, 2),
                "discount_level": round(discount, 2),
                "opportunity_score": round(opportunity, 2)
            })

    df = pd.DataFrame(results)

    if df.empty:
        return []

    df = df.sort_values(by="opportunity_score", ascending=False)

    return df.to_dict(orient="records")

def get_stock_detail(ticker_symbol):

    ticker = yf.Ticker(ticker_symbol)

    end_date = datetime.today()
    start_date = end_date - timedelta(days=90)

    hist = ticker.history(start=start_date, end=end_date)

    hist["moving_avg"] = hist["Close"].rolling(window=10).mean()

    return {
        "dates": hist.index.strftime("%Y-%m-%d").tolist(),
        "price": hist["Close"].round(2).tolist(),
        "moving_avg": hist["moving_avg"].fillna(0).round(2).tolist()
    }