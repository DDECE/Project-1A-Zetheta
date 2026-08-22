"""
Django Management Command to Seed Initial HTTPE Catalog & Sharded Database Blocks.
Usage: python manage.py seed_httpe_data
"""

from django.core.management.base import BaseCommand
from decimal import Decimal
from apps.products.models import Product, Seller, Category
from apps.accounts.models import ShardBlock, UserShippingAddress


class Command(BaseCommand):
    help = 'Seeds initial chocolate marketplace products and distributed database shard blocks'

    def handle(self, *args, **options):
        self.stdout.write(self.style.NOTICE("Initializing HTTPE Distributed Database Shards..."))

        # 1. Seed Categories & Sellers
        cat_chocolate, _ = Category.objects.get_or_create(
            name="Chocolates & Sweets",
            defaults={"slug": "chocolates-sweets", "description": "Gourmet European chocolates"}
        )

        seller_chocohaven, _ = Seller.objects.get_or_create(
            name="ChocoHaven_Official",
            defaults={"positive_feedback_pct": "99.4%", "total_feedback": 18450}
        )

        seller_swiss, _ = Seller.objects.get_or_create(
            name="SwissLuxury_Direct",
            defaults={"positive_feedback_pct": "99.8%", "total_feedback": 34100}
        )

        # 2. Seed Initial Products
        products_data = [
            {
                "product_id": "CHOC-001",
                "title": "Godiva Signature Artisan Truffles Gift Box - 24 pcs Assorted Dark & Milk Chocolates",
                "brand": "Godiva",
                "price_eur": Decimal("34.50"),
                "price_usd": Decimal("37.20"),
                "approx_price_usd": "US $37.20",
                "original_price_eur": Decimal("42.00"),
                "rating": 4.9,
                "rating_count": 842,
                "condition": "Brand New",
                "quantity_available": 24,
                "quantity_sold": 412,
                "seller": seller_chocohaven,
                "category": cat_chocolate,
                "image_url": "https://images.unsplash.com/photo-1549007994-cb92caebd54b?auto=format&fit=crop&w=800&q=80",
                "description": "Luxurious Belgian chocolate selection with velvety ganache, pralines, and rich dark chocolate truffles.",
                "active_offer_text": "Special Deal: 15% OFF today",
                "weight": "320g (24 pieces)",
                "flavor": "Assorted Dark Ganache, Hazelnut Praline, Salted Caramel",
                "origin": "Brussels, Belgium",
                "cocoa_percentage": "50% - 85% Blend",
            },
            {
                "product_id": "CHOC-002",
                "title": "Lindt Swiss Master Chocolatier Gold Bar 300g - Grand Dark Hazelnuts & Roasted Almonds",
                "brand": "Lindt",
                "price_eur": Decimal("9.99"),
                "price_usd": Decimal("10.80"),
                "approx_price_usd": "US $10.80",
                "original_price_eur": Decimal("12.50"),
                "rating": 4.8,
                "rating_count": 1250,
                "condition": "Brand New",
                "quantity_available": 180,
                "quantity_sold": 2980,
                "seller": seller_swiss,
                "category": cat_chocolate,
                "image_url": "https://images.unsplash.com/photo-1548907040-4baa42d10919?auto=format&fit=crop&w=800&q=80",
                "description": "Giant Swiss dark chocolate slab studded with whole roasted Mediterranean hazelnuts.",
                "active_offer_text": "Buy 2 Get 1 at 20% OFF",
                "weight": "300g Giant Bar",
                "flavor": "Rich Dark with Whole Crunchy Hazelnuts",
                "origin": "Kilchberg, Switzerland",
                "cocoa_percentage": "60% Dark Cocoa",
            }
        ]

        for p_data in products_data:
            Product.objects.update_or_create(
                product_id=p_data["product_id"],
                defaults=p_data
            )
        self.stdout.write(self.style.SUCCESS(f"Successfully seeded {len(products_data)} products."))

        # 3. Seed Sharded Blocks (Matching HTTPE Sharding Specification)
        shard_blocks = [
            {
                "block_id": "BLK-00918",
                "shard_key": "derindaja5@gmail.com",
                "user_username": "derindaja",
                "phone_number": "+49 176 8923011",
                "user_balance": Decimal("850.00"),
                "transactional_history": ["TX-9901 (+€500.00 Deposit)", "TX-9942 (-€34.50 Godiva Dark)"],
                "logs_data": ["[AUTH] OAuth token refreshed at Frankfurt edge", "[KYC] Level 2 Tier Verified"],
                "session_data": "SESS-EU-781a9f029bc (Active: Chrome 126)",
                "event_data": "KAFKA_OFFSET_104928: User logged in",
                "server_node": "Shard-Node-01 (Frankfurt)",
                "row_index": 0,
            },
            {
                "block_id": "BLK-00919",
                "shard_key": "alice.schmidt@berlin.de",
                "user_username": "aschmidt_99",
                "phone_number": "+49 151 4455667",
                "user_balance": Decimal("1240.50"),
                "transactional_history": ["TX-8801 (-€11.49 Ferrero Rocher)", "TX-8910 (-€78.00 Godiva Gold)"],
                "logs_data": ["[PAYMENT] Visa 3D Secure 2.2 challenge validated", "[CACHE] Balance hot-cached in Redis Cluster"],
                "session_data": "SESS-EU-331e88102ca (Active: Firefox 128)",
                "event_data": "KAFKA_OFFSET_104930: Cart updated",
                "server_node": "Shard-Node-01 (Frankfurt)",
                "row_index": 1,
            },
            {
                "block_id": "BLK-00920",
                "shard_key": "marc.dubois@paris.fr",
                "user_username": "marcdubois",
                "phone_number": "+33 6 12 34 56 78",
                "user_balance": Decimal("42.00"),
                "transactional_history": ["TX-7712 (-€9.99 Milka Oreo)", "TX-7750 (-€25.00 P2P Transfer)"],
                "logs_data": ["[FRAUD] Low risk score 0.04 evaluated via XGBoost engine", "[AUDIT] ACID WAL committed"],
                "session_data": "SESS-EU-9921c5f891b (Active: Safari 17.5)",
                "event_data": "KAFKA_OFFSET_104935: Order placed",
                "server_node": "Shard-Node-02 (Dublin)",
                "row_index": 0,
            },
            {
                "block_id": "BLK-00921",
                "shard_key": "elena.rossi@milano.it",
                "user_username": "elena_rossi",
                "phone_number": "+39 340 1234567",
                "user_balance": Decimal("5120.00"),
                "transactional_history": ["TX-6610 (+€2,000.00 Wire)", "TX-6632 (-€24.99 Lindt Swiss)"],
                "logs_data": ["[SETTLEMENT] SEPA Instant clearing batch sync", "[2PC] Phase 1 Prepared, Phase 2 Committed"],
                "session_data": "SESS-EU-4409b621ae8 (Active: Mobile App)",
                "event_data": "KAFKA_OFFSET_104941: Settlement dispatched",
                "server_node": "Shard-Node-03 (Amsterdam)",
                "row_index": 0,
            }
        ]

        for s_data in shard_blocks:
            ShardBlock.objects.update_or_create(
                block_id=s_data["block_id"],
                defaults=s_data
            )

        # 4. Seed User Shipping Profile
        UserShippingAddress.objects.update_or_create(
            email="derindaja5@gmail.com",
            defaults={
                "country": "Germany",
                "first_name": "Derin",
                "last_name": "Daja",
                "street_address": "Friedrichstraße 42",
                "security_code": "SEC-8942",
                "zip_code": "10117",
                "city": "Berlin",
                "country_code": "+49",
                "phone": "1768923011"
            }
        )

        self.stdout.write(self.style.SUCCESS("All HTTPE Shard Blocks & Shipping Profiles successfully populated!"))
