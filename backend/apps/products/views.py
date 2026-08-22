"""
API Views for Chocolate Marketplace Products.
"""

from rest_framework import generics, status
from rest_framework.response import Response
from rest_framework.views import APIView
from django.db.models import Q
from .models import Product, Category
from .serializers import ProductSerializer, CategorySerializer


class ProductListView(generics.ListAPIView):
    """
    List all chocolate products with optional search query and category filtering.
    """
    serializer_class = ProductSerializer

    def get_queryset(self):
        queryset = Product.objects.select_related('seller', 'category').all()
        query = self.request.query_params.get('q', None)
        category = self.request.query_params.get('category', None)
        brand = self.request.query_params.get('brand', None)

        if query:
            queryset = queryset.filter(
                Q(title__icontains=query) |
                Q(brand__icontains=query) |
                Q(description__icontains=query) |
                Q(flavor__icontains=query)
            )
        
        if category and category.lower() != 'all':
            queryset = queryset.filter(category__name__iexact=category)

        if brand:
            queryset = queryset.filter(brand__iexact=brand)

        return queryset


class ProductDetailView(generics.RetrieveAPIView):
    """
    Retrieve single chocolate product by product_id.
    """
    serializer_class = ProductSerializer
    lookup_field = 'product_id'
    queryset = Product.objects.select_related('seller', 'category').all()


class CategoryListView(generics.ListAPIView):
    """
    List all available categories.
    """
    serializer_class = CategorySerializer
    queryset = Category.objects.all()
