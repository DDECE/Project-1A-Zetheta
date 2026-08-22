from django.contrib import admin
from .models import ShardBlock, UserShippingAddress

@admin.register(ShardBlock)
class ShardBlockAdmin(admin.ModelAdmin):
    list_display = ('block_id', 'shard_key', 'user_username', 'server_node', 'user_balance', 'row_index')
    search_fields = ('block_id', 'shard_key', 'user_username', 'server_node')
    list_filter = ('server_node',)

@admin.register(UserShippingAddress)
class UserShippingAddressAdmin(admin.ModelAdmin):
    list_display = ('email', 'first_name', 'last_name', 'city', 'country', 'security_code', 'phone')
    search_fields = ('email', 'first_name', 'last_name', 'security_code')
