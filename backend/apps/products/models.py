"""
Django Models for Chocolate Marketplace Catalog & Inventory.
"""

from django.db import models


class Seller(models.Model):
    name = models.CharField(max_length=128, unique=True)
    positive_feedback_pct = models.CharField(max_length=16, default="99.4%")
    total_feedback = models.PositiveIntegerField(default=12400)
    joined_date = models.DateField(auto_now_add=True)

    class Meta:
        verbose_name = 'Seller'
        verbose_name_plural = 'Sellers'

    def __str__(self):
        return f"{self.name} ({self.positive_feedback_pct} positive)"


class Category(models.Model):
    name = models.CharField(max_length=64, unique=True)
    slug = models.SlugField(max_length=64, unique=True)
    description = models.TextField(blank=True)

    class Meta:
        verbose_name = 'Category'
        verbose_name_plural = 'Categories'

    def __str__(self):
        return self.name


class Product(models.Model):
    product_id = models.CharField(max_length=64, unique=True, db_index=True)
    title = models.CharField(max_length=255, db_index=True)
    brand = models.CharField(max_length=128, db_index=True)
    category = models.ForeignKey(Category, on_delete=models.SET_NULL, null=True, blank=True, related_name='products')
    seller = models.ForeignKey(Seller, on_delete=models.CASCADE, related_name='products')
    
    price_eur = models.DecimalField(max_digits=10, decimal_places=2)
    price_usd = models.DecimalField(max_digits=10, decimal_places=2)
    approx_price_usd = models.CharField(max_length=32, default="US $12.50")
    original_price_eur = models.DecimalField(max_digits=10, decimal_places=2, null=True, blank=True)
    
    rating = models.FloatField(default=4.8)
    rating_count = models.PositiveIntegerField(default=342)
    condition = models.CharField(max_length=64, default="Brand New")
    
    quantity_available = models.PositiveIntegerField(default=50)
    quantity_sold = models.PositiveIntegerField(default=120)
    
    image_url = models.URLField(max_length=512)
    description = models.TextField()
    active_offer_text = models.CharField(max_length=128, blank=True, null=True)
    
    # Specification details
    weight = models.CharField(max_length=64, default="100g")
    flavor = models.CharField(max_length=64, default="Dark / Milk / Truffle")
    origin = models.CharField(max_length=64, default="Switzerland / Belgium / Germany")
    cocoa_percentage = models.CharField(max_length=32, default="70%")
    
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)

    class Meta:
        verbose_name = 'Chocolate Product'
        verbose_name_plural = 'Chocolate Products'
        ordering = ['-created_at']

    def __str__(self):
        return f"{self.brand} - {self.title} (€{self.price_eur})"
