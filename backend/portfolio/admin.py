from django.contrib import admin
from .models import Portfolio, Stock


@admin.register(Portfolio)
class PortfolioAdmin(admin.ModelAdmin):
    list_display = ('id', 'name', 'sector')
    list_filter = ('sector',)
    search_fields = ('name',)


@admin.register(Stock)
class StockAdmin(admin.ModelAdmin):
    list_display = (
        'id',
        'stock_name',
        'ticker',
        'portfolio',
        'pe_ratio',
        'discount_level',
        'opportunity_score',
        'last_updated'
    )
    list_filter = ('portfolio',)
    search_fields = ('stock_name', 'ticker')