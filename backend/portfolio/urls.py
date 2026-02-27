from django.urls import path
from .views import PortfolioListView, PortfolioAnalysisView, StockDetailView

urlpatterns = [
    path('portfolios/', PortfolioListView.as_view()),
    path('portfolios/<int:pk>/analysis/', PortfolioAnalysisView.as_view()),
    path('stocks/<int:pk>/detail/', StockDetailView.as_view()),
]
