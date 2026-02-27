from django.conf import settings
from django.db import models


class Portfolio(models.Model):
    SECTOR_CHOICES = [
        ("IT", "IT"),
        ("Automobile", "Automobile"),
        ("Banking", "Banking"),
        ("Business", "Business"),
    ]

    user = models.ForeignKey(
        settings.AUTH_USER_MODEL,
        on_delete=models.CASCADE,
        related_name="portfolios",
    )
    name = models.CharField(max_length=100)
    sector = models.CharField(max_length=50, choices=SECTOR_CHOICES)

    class Meta:
        ordering = ["name"]

    def __str__(self):
        return self.name


class Stock(models.Model):
    portfolio = models.ForeignKey(
        Portfolio,
        on_delete=models.CASCADE,
        related_name="stocks",
    )
    stock_name = models.CharField(max_length=200, db_index=True)
    ticker = models.CharField(max_length=20, db_index=True)
    pe_ratio = models.FloatField(null=True, blank=True)
    discount_level = models.FloatField(null=True, blank=True)
    opportunity_score = models.FloatField(null=True, blank=True, db_index=True)
    last_updated = models.DateTimeField(null=True, blank=True, db_index=True)

    class Meta:
        ordering = ["-opportunity_score", "stock_name"]
        constraints = [
            models.UniqueConstraint(
                fields=["portfolio", "ticker"],
                name="uniq_stock_per_portfolio_ticker",
            )
        ]
        indexes = [
            models.Index(fields=["portfolio", "-opportunity_score"]),
        ]

    def __str__(self):
        return f"{self.stock_name} ({self.ticker})"
