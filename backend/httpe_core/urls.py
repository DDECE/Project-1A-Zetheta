"""
Root URL Configuration for HTTPE Distributed Transaction Engine.
Routes all REST APIs for products, accounts/shards, transactions, fraud ML, and Kafka events.
"""

from django.contrib import admin
from django.urls import path, include
from rest_framework import routers

urlpatterns = [
    path('admin/', admin.site.urls),
    
    # Core API Endpoints
    path('api/v1/products/', include('apps.products.urls')),
    path('api/v1/accounts/', include('apps.accounts.urls')),
    path('api/v1/transactions/', include('apps.transactions.urls')),
    path('api/v1/fraud/', include('apps.fraud_detection.urls')),
    path('api/v1/events/', include('apps.events.urls')),
]
