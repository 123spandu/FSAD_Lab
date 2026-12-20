# Program 7 – MongoDB Comparison & Logical Selectors (Company Database)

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
use company
```

## Step 3: Insert sample data
```js
db.employees.insertMany([
  { eid: 101, name: "Test1", dept: "Manager", salary: 100000, score: 6.7, status: "Active" },
  { eid: 102, name: "Test2", dept: "HR",      salary: 75000,  score: 4.5, status: "Active" },
  { eid: 103, name: "Test3", dept: "SE",      salary: 80000,  score: 4.5, status: "Active" },
  { eid: 104, name: "Test4", dept: "SE",      salary: 78000,  score: 5.1, status: "On Leave" },
  { eid: 105, name: "Test5", dept: "SE",      salary: 79000,  score: 4.3, status: "Active" }
])
```

## Step 4: Comparison selectors

**$gt and $lte** – salary greater than 76000 and up to 79000
```js
db.employees.find({ salary: { $gt: 76000, $lte: 79000 } })
```

**$in** – employees in HR or Manager
```js
db.employees.find({ dept: { $in: ["HR", "Manager"] } })
```

**$ne** – employees not on leave
```js
db.employees.find({ status: { $ne: "On Leave" } })
```

## Step 5: Logical selectors

**$and (implicit)** – SE department with salary above 79000
```js
db.employees.find({ dept: "SE", salary: { $gt: 79000 } })
```

**$or** – Manager department OR score 5 and above
```js
db.employees.find({ $or: [{ dept: "Manager" }, { score: { $gte: 5 } }] })
```

## Step 6: Combined query
Active employees in SE or HR earning less than 80000
```js
db.employees.find({ status: "Active", dept: { $in: ["SE", "HR"] }, salary: { $lt: 80000 } })
```

## Useful extras
```
db.employees.find()        // show all documents
db.employees.drop()        // delete the collection to start over
exit                       // leave mongosh
```

Each result is shown as a document with an auto-generated `_id: ObjectId('...')` along with the fields above.