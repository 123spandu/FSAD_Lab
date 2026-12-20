# Program 8 – Aggregation Pipeline & Text Search on Catalog Collection

## Step 1: Start MongoDB
**Linux (Ubuntu):**
```
sudo systemctl start mongod
mongosh
```
**Windows:** MongoDB runs as a service automatically. Just open a terminal and type:
```
mongosh
```

## Step 2: Create / switch to the database
```
use shop
```

## Step 3: Insert catalog data
```js
db.catalog.insertMany([
  { item_id: "A001", name: "Durable Backpack",
    description: "A heavy duty backpack made with tough materials to work in nature",
    tags: ["backpack", "durable", "heavy"], price: 207 },
  { item_id: "A002", name: "Metallic Chair",
    description: "A chair made from aluminium and steel, strong and lightweight",
    tags: ["chair", "strong", "metal"], price: 100 },
  { item_id: "A003", name: "Outdoor T-shirt",
    description: "A kevlar infused cotton t-shirt which is durable and preferred for outdoor",
    tags: ["t-shirt", "durable", "nature"], price: 50 }
])
```

## Step 4: Create a text index
Required before `$text` search can be used (only one text index per collection).
```js
db.catalog.createIndex({ name: "text", description: "text", tags: "text" })
```

## Step 5: Run the aggregation pipeline
- **$match + $text** – finds items containing "durable" OR "nature"
- **$project** – shows only name, price and the relevance score
- **$sort** – highest score first
```js
db.catalog.aggregate([
  { $match: { $text: { $search: "durable nature" } } },
  { $project: { _id: 0, name: 1, price: 1, score: { $meta: "textScore" } } },
  { $sort: { score: -1 } }
])
```

## Useful extras
```
db.catalog.find()          // show all documents
db.catalog.getIndexes()    // check the text index exists
db.catalog.drop()          // delete the collection to start over
exit                       // leave mongosh
```