# Program 7 – MongoDB Comparison & Logical Operators (Company Database)

## Quick way: run everything at once
`queries.js` inserts the data and runs every query below, printing each result.
```
mongosh --file queries.js
```
Or from inside mongosh: `load("queries.js")`

---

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

## Step 4: Comparison operators

| Operator | Meaning |
|---|---|
| `$eq` | equal to |
| `$ne` | not equal to |
| `$gt` | greater than |
| `$gte` | greater than or equal to |
| `$lt` | less than |
| `$lte` | less than or equal to |
| `$in` | matches any value in a list |
| `$nin` | matches none of the values in a list |

**$eq** – employees in SE → *Test3, Test4, Test5*
```js
db.employees.find({ dept: { $eq: "SE" } })
```

**$ne** – employees not on leave → *Test1, Test2, Test3, Test5*
```js
db.employees.find({ status: { $ne: "On Leave" } })
```

**$gt** – salary greater than 79000 → *Test1, Test3*
```js
db.employees.find({ salary: { $gt: 79000 } })
```

**$gte** – score 5 and above → *Test1, Test4*
```js
db.employees.find({ score: { $gte: 5 } })
```

**$lt** – salary less than 78000 → *Test2*
```js
db.employees.find({ salary: { $lt: 78000 } })
```

**$lte** – salary up to 78000 → *Test2, Test4*
```js
db.employees.find({ salary: { $lte: 78000 } })
```

**$gt + $lte (range)** – salary above 76000 and up to 79000 → *Test4, Test5*
```js
db.employees.find({ salary: { $gt: 76000, $lte: 79000 } })
```

**$in** – employees in HR or Manager → *Test1, Test2*
```js
db.employees.find({ dept: { $in: ["HR", "Manager"] } })
```

**$nin** – employees not in HR and not Manager → *Test3, Test4, Test5*
```js
db.employees.find({ dept: { $nin: ["HR", "Manager"] } })
```

## Step 5: Logical operators

| Operator | Meaning |
|---|---|
| `$and` | all conditions must be true |
| `$or` | at least one condition must be true |
| `$nor` | none of the conditions may be true |
| `$not` | reverses the condition on one field |

**$and** – SE department AND salary 79000 or more → *Test3, Test5*
```js
db.employees.find({ $and: [{ dept: "SE" }, { salary: { $gte: 79000 } }] })
```

**Implicit $and** – fields separated by commas are joined with AND → *Test3, Test5*
```js
db.employees.find({ dept: "SE", status: "Active" })
```

**$or** – Manager department OR score 5 and above → *Test1, Test4*
```js
db.employees.find({ $or: [{ dept: "Manager" }, { score: { $gte: 5 } }] })
```

**$nor** – NOT in HR and NOT on leave → *Test1, Test3, Test5*
```js
db.employees.find({ $nor: [{ dept: "HR" }, { status: "On Leave" }] })
```

**$not** – score NOT greater than 5 → *Test2, Test3, Test5*
```js
db.employees.find({ score: { $not: { $gt: 5 } } })
```

## Step 6: Combined queries

Active employees in SE or HR earning less than 80000 → *Test2, Test5*
```js
db.employees.find({ status: "Active", dept: { $in: ["SE", "HR"] }, salary: { $lt: 80000 } })
```

(SE or HR) AND (score 5 and above or salary below 76000) → *Test2, Test4*
```js
db.employees.find({
  $and: [
    { $or: [{ dept: "SE" }, { dept: "HR" }] },
    { $or: [{ score: { $gte: 5 } }, { salary: { $lt: 76000 } }] }
  ]
})
```

Count employees earning 79000 or more → *3*
```js
db.employees.countDocuments({ salary: { $gte: 79000 } })
```

## Useful extras
```
db.employees.find()                 // show all documents
db.employees.find({}, { _id: 0 })   // show all documents without _id
db.employees.drop()                 // delete the collection to start over
exit                                // leave mongosh
```

Each result is shown as a document with an auto-generated `_id: ObjectId('...')` along with the fields above. Add `{ _id: 0 }` as the second argument of `find()` to hide it.
