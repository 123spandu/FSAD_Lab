// Program 7 - MongoDB Comparison & Logical Operators (Company Database)
// Run all queries at once:   mongosh --file queries.js
// Or from inside mongosh:    load("queries.js")

db = db.getSiblingDB("company");

// start fresh every time the script is run
db.employees.drop();

db.employees.insertMany([
    { eid: 101, name: "Test1", dept: "Manager", salary: 100000, score: 6.7, status: "Active" },
    { eid: 102, name: "Test2", dept: "HR", salary: 75000, score: 4.5, status: "Active" },
    { eid: 103, name: "Test3", dept: "SE", salary: 80000, score: 4.5, status: "Active" },
    { eid: 104, name: "Test4", dept: "SE", salary: 78000, score: 5.1, status: "On Leave" },
    { eid: 105, name: "Test5", dept: "SE", salary: 79000, score: 4.3, status: "Active" }
]);

// hide _id so the output is easy to read
const hide = { _id: 0 };

function show(title, query) {
    print("\n===== " + title + " =====");
    printjson(db.employees.find(query, hide).toArray());
}

// ---------------- COMPARISON OPERATORS ----------------

// $eq  - equal to
show("$eq : dept is SE", { dept: { $eq: "SE" } });

// $ne  - not equal to
show("$ne : status is not On Leave", { status: { $ne: "On Leave" } });

// $gt  - greater than
show("$gt : salary > 79000", { salary: { $gt: 79000 } });

// $gte - greater than or equal to
show("$gte : score >= 5", { score: { $gte: 5 } });

// $lt  - less than
show("$lt : salary < 78000", { salary: { $lt: 78000 } });

// $lte - less than or equal to
show("$lte : salary <= 78000", { salary: { $lte: 78000 } });

// range - two operators on the same field
show("$gt + $lte : 76000 < salary <= 79000", { salary: { $gt: 76000, $lte: 79000 } });

// $in  - matches any value in the list
show("$in : dept is HR or Manager", { dept: { $in: ["HR", "Manager"] } });

// $nin - matches none of the values in the list
show("$nin : dept is not HR and not Manager", { dept: { $nin: ["HR", "Manager"] } });

// ---------------- LOGICAL OPERATORS ----------------

// $and - all conditions must be true
show("$and : dept SE AND salary >= 79000", {
    $and: [{ dept: "SE" }, { salary: { $gte: 79000 } }]
});

// implicit $and - commas between fields mean AND
show("implicit $and : dept SE AND status Active", { dept: "SE", status: "Active" });

// $or  - at least one condition must be true
show("$or : dept Manager OR score >= 5", {
    $or: [{ dept: "Manager" }, { score: { $gte: 5 } }]
});

// $nor - none of the conditions may be true
show("$nor : NOT in HR AND NOT On Leave", {
    $nor: [{ dept: "HR" }, { status: "On Leave" }]
});

// $not - reverses the condition on one field
show("$not : score NOT greater than 5", { score: { $not: { $gt: 5 } } });

// ---------------- COMBINED QUERIES ----------------

// comparison + logical together
show("Combined : Active, in SE or HR, salary < 80000", {
    status: "Active",
    dept: { $in: ["SE", "HR"] },
    salary: { $lt: 80000 }
});

// $or nested inside $and
show("Combined : (SE or HR) AND (score >= 5 or salary < 76000)", {
    $and: [
        { $or: [{ dept: "SE" }, { dept: "HR" }] },
        { $or: [{ score: { $gte: 5 } }, { salary: { $lt: 76000 } }] }
    ]
});

// count instead of listing
print("\n===== Count : employees with salary >= 79000 =====");
print(db.employees.countDocuments({ salary: { $gte: 79000 } }));
