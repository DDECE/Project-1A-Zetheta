from django.contrib import admin
from .models import Product, Seller, Category

@admin.register(Seller)
class SellerAdmin(admin.ModelAdmin):
    list_display = ('name', 'positive_feedback_pct', 'total_feedback')
    search_fields = ('name',)

@admin.register(Category)
class CategoryAdmin(admin.ModelAdmin):
    list_display = ('name', 'slug')
    prepopulated_fields = {'slug': ('name',)}

@admin.register(Product)
class ProductAdmin(admin.ModelAdmin):
    list_display = ('product_id', 'title', 'brand', 'price_eur', 'quantity_available', 'quantity_sold')
    list_filter = ('brand', 'condition', 'category')
    search_fields = ('title', 'brand', 'product_id', 'description')
