from django.urls import path
from .views import ProductListView, ProductDetailView, CategoryListView

app_name = 'products'

urlpatterns = [
    path('', ProductListView.as_view(), name='product-list'),
    path('<str:product_id>/', ProductDetailView.as_view(), name='product-detail'),
    path('categories/all/', CategoryListView.as_view(), name='category-list'),
]
