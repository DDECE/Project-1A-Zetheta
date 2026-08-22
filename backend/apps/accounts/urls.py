from django.urls import path
from .views import ShardLookupView, ShardBlockListView, UserShippingAddressView

app_name = 'accounts'

urlpatterns = [
    path('lookup/', ShardLookupView.as_view(), name='shard-lookup'),
    path('shards/', ShardBlockListView.as_view(), name='shard-list'),
    path('shipping/', UserShippingAddressView.as_view(), name='user-shipping'),
]
