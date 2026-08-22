# HTTPE Distributed Transaction & Sharding Engine (Django Backend)

A high-performance Django & Django REST Framework (DRF) backend implementing key-based and row-based database sharding, two-phase commit (2PC) ACID transactions, Kafka event streams, and real-time fraud scoring for 12,000+ TPS distributed workloads.

---

## 🏛️ Django Core Structure

```text
backend/
├── manage.py
├── requirements.txt
├── README.md
├── httpe_core/                      # Django Core Project Config
│   ├── __init__.py
│   ├── settings.py                  # Multi-Database topology, REST Framework, Kafka & Redis settings
│   ├── urls.py                      # Root URL routing to apps
│   ├── wsgi.py                      # Production WSGI entry point
│   ├── asgi.py                      # Async ASGI entry point
│   └── routers.py                   # ShardDatabaseRouter (Consistent Hash Partitioning across Shards 01-04)
│
└── apps/
    ├── products/                    # Catalog, Inventory & Search App
    │   ├── models.py                # Product, Seller, Category models
    │   ├── serializers.py           # DRF Serializers
    │   ├── views.py                 # ProductListView, ProductDetailView
    │   ├── urls.py                  # /api/v1/products/
    │   └── admin.py
    │
    ├── accounts/                    # Sharded User Row Blocks & KYC App
    │   ├── models.py                # ShardBlock (Dedicated row sharding), UserShippingAddress
    │   ├── serializers.py           # ShardBlockSerializer, UserShippingAddressSerializer
    │   ├── views.py                 # ShardLookupView, ShardBlockListView
    │   ├── urls.py                  # /api/v1/accounts/
    │   └── management/commands/
    │       └── seed_httpe_data.py   # Seeding command across distributed shards
    │
    ├── transactions/                # HTTPE 2PC & ACID Settlement App
    │   ├── models.py                # TransactionRecord, WriteAheadLog (WAL), IdempotencyRecord
    │   ├── serializers.py           # Payment & Transaction Serializers
    │   ├── engine.py                # Python HTTPE 2PC Coordinator & ACID lock manager
    │   ├── views.py                 # ProcessPaymentView, TransactionHistoryView
    │   ├── urls.py                  # /api/v1/transactions/
    │   └── management/commands/
    │       └── simulate_httpe_load.py # 12,000+ TPS benchmark harness CLI
    │
    ├── fraud_detection/             # Real-time ML Risk Scoring App
    │   ├── models.py                # FraudAssessmentLog
    │   ├── serializers.py           # Evaluation Serializers
    │   ├── ml_engine.py             # Feature vector risk inference algorithm (< 2ms)
    │   ├── views.py                 # /api/v1/fraud/evaluate/
    │   └── urls.py
    │
    └── events/                      # Apache Kafka Event Backbone
        ├── models.py                # KafkaEventRecord
        ├── serializers.py           # KafkaEventRecordSerializer
        ├── kafka_producer.py        # High-throughput partitioned event publisher
        ├── views.py                 # /api/v1/events/stream/
        └── urls.py
```

---

## 🚀 Quickstart & Setup

### 1. Install Dependencies
```bash
pip install -r requirements.txt
```

### 2. Apply Migrations across Database Shards
```bash
python manage.py migrate
python manage.py migrate --database=shard_01
python manage.py migrate --database=shard_02
python manage.py migrate --database=shard_03
python manage.py migrate --database=shard_04
```

### 3. Seed Initial Data
```bash
python manage.py seed_httpe_data
```

### 4. Run Django Development Server
```bash
python manage.py runserver 8000
```

### 5. Execute 12,000+ TPS Load Harness
```bash
python manage.py simulate_httpe_load --target-tps 12500 --duration 10
```

---

## 📡 Core REST Endpoints

- `GET /api/v1/products/` - Query chocolate catalog & search
- `GET /api/v1/products/{id}/` - Product details & specifications
- `GET /api/v1/accounts/lookup/?key={email}` - Deterministic shard partition routing
- `GET /api/v1/accounts/shards/` - Active row-sharded data blocks
- `POST /api/v1/accounts/shipping/` - Update shipping profile & security code
- `POST /api/v1/transactions/process/` - Execute ACID 2PC transaction
- `POST /api/v1/fraud/evaluate/` - Real-time ML risk scoring (< 2ms)
- `GET /api/v1/events/stream/` - Stream live Kafka events
