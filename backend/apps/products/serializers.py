"""
Django REST Framework Serializers for Chocolate Marketplace Catalog.
"""

from rest_framework import serializers
from .models import Product, Seller, Category


class SellerSerializer(serializers.ModelSerializer):
    positiveFeedback = serializers.CharField(source='positive_feedback_pct')
    totalFeedback = serializers.IntegerField(source='total_feedback')

    class Meta:
        model = Seller
        fields = ['name', 'positiveFeedback', 'totalFeedback']


class CategorySerializer(serializers.ModelSerializer):
    class Meta:
        model = Category
        fields = ['id', 'name', 'slug', 'description']


class ProductSerializer(serializers.ModelSerializer):
    id = serializers.CharField(source='product_id')
    priceEUR = serializers.FloatField(source='price_eur')
    priceUSD = serializers.FloatField(source='price_usd')
    approxPriceUSD = serializers.CharField(source='approx_price_usd')
    originalPriceEUR = serializers.FloatField(source='original_price_eur', allow_null=True, required=False)
    ratingCount = serializers.IntegerField(source='rating_count')
    quantityAvailable = serializers.IntegerField(source='quantity_available')
    quantitySold = serializers.IntegerField(source='quantity_sold')
    image = serializers.CharField(source='image_url')
    activeOfferText = serializers.CharField(source='active_offer_text', allow_null=True, required=False)
    
    seller = SellerSerializer(read_only=True)
    details = serializers.SerializerMethodField()

    class Meta:
        model = Product
        fields = [
            'id', 'title', 'brand', 'priceEUR', 'priceUSD', 'approxPriceUSD',
            'originalPriceEUR', 'rating', 'ratingCount', 'condition',
            'quantityAvailable', 'quantitySold', 'seller', 'image',
            'description', 'details', 'activeOfferText'
        ]

    def get_details(self, obj):
        return {
            'weight': obj.weight,
            'flavor': obj.flavor,
            'origin': obj.origin,
            'cocoaPercentage': obj.cocoa_percentage,
        }
