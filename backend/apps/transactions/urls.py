from django.urls import path
from .views import ProcessPaymentView, TransactionHistoryView, ShardStatsView

app_name = 'transactions'

urlpatterns = [
    path('process/', ProcessPaymentView.as_view(), name='process-payment'),
    path('history/', TransactionHistoryView.as_view(), name='tx-history'),
    path('stats/', ShardStatsView.as_view(), name='shard-stats'),
]
