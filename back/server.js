const express = require('express');
const mysql = require('mysql');
const cors = require('cors');

const app = express()
app.use(cors())


// getting credentials
const db = mysql.createConnection({
    host: "localhost",
    port: 3306,
    user: 'test',
    password: 'test1',
    database: 'hw2'
})


// fetching data and making error cases
app.get('/crew', (req, res)=> {
    const sql = 'SELECT * from crewmembers;';
    db.query(sql, (err, data)=>{
        if (err) {
            return res.json(err);
        }
        return res.json(data);
    })
})
//base route for testing purposes
app.get('/', (re, res)=> {
    return res.json("From backend, app running");
})

// catching errs
const q = (sql, params=[])=>
    new Promise((resolve,reject) => {
        db.query(sql, params, (err, rows) => (err ? reject(err) : resolve(rows)))
    });

// q1
app.get('/q1', async(req, res)=>{
    const sql =
    `SELECT 
      f.flight_id AS fID, 
      a.name AS airline, 
      ac.model AS aircraft, 
      f.status AS Fstatus
    FROM Flights f
    JOIN Airlines a  ON f.airline_id  = a.airline_id
    JOIN Aircrafts ac ON f.aircraft_id = ac.aircraft_id;`;
    try 
    {
        res.json(await q(sql));
    }
    catch (e)
    {
        res.status(500).json({error: e.message});
    }
});

//2

app.get('/q2', async (req, res) => {
  const sql = `
    SELECT
      r.reservation_id AS Rid,
      p.first_name     AS PFName,
      p.last_name      AS PLName,
      r.flight_id      AS RFlightID,
      r.seat_number    AS Seat
    FROM Reservations r
    JOIN Passengers  p ON r.passenger_id = p.passenger_id
    JOIN Flights     f ON r.flight_id    = f.flight_id;
  `;
  try {
    res.json(await q(sql));
  } catch (e) {
    res.status(500).json({ error: e.message });
  }
});


// 3
app.get('/q3', async (req, res) => {
  const sql = `
    SELECT
      t.ticket_id   AS Tid,
      p.first_name  AS PFName,
      p.last_name   AS PLName,
      f.status      AS FStatus,
      t.price       AS Tprice
    FROM Tickets t
    JOIN Reservations r ON t.reservation_id = r.reservation_id
    JOIN Passengers  p ON r.passenger_id    = p.passenger_id
    JOIN Flights     f ON r.flight_id       = f.flight_id;
  `;
  try {
    res.json(await q(sql));
  } catch (e) {
    res.status(500).json({ error: e.message });
  }
});

// 4
app.get('/q4', async (req, res) => {
  const sql = `
    SELECT 
      pay.payment_id AS PID,
      t.ticket_id    AS Tid,
      p.first_name   AS PFName,
      p.last_name    AS PLName,
      pay.method     AS PMethod,
      pay.amount     AS PAmt
    FROM Payments pay
    JOIN Tickets      t ON pay.ticket_id    = t.ticket_id
    JOIN Reservations r ON t.reservation_id = r.reservation_id
    JOIN Passengers   p ON r.passenger_id   = p.passenger_id;
  `;
  try {
    res.json(await q(sql));
  } catch (e) {
    res.status(500).json({ error: e.message });
  }
});

// 5
app.get('/q5', async (req, res) => {
  const sql = `
    SELECT
      f.flight_id,
      dep.name       AS departure,
      arr.name       AS arrival,
      f.departure_time AS FDeptT,
      f.arrival_time   AS FArrT
    FROM Flights f
    JOIN Airports dep ON f.departure_airport = dep.airport_id
    JOIN Airports arr ON f.arrival_airport   = arr.airport_id;
  `;
  try {
    res.json(await q(sql));
  } catch (e) {
    res.status(500).json({ error: e.message });
  }
});

//6 
app.get('/q6', async (req, res) => {
  const sql = `
    SELECT 
      f.flight_id   AS Fid,
      c.first_name  AS CFName,
      c.last_name   AS CLName,
      c.role        AS CRole
    FROM FlightCrew fc
    JOIN Flights     f ON fc.flight_id = f.flight_id
    JOIN CrewMembers c ON fc.crew_id   = c.crew_id
    ORDER BY f.flight_id;
  `;
  try {
    res.json(await q(sql));
  } catch (e) {
    res.status(500).json({ error: e.message });
  }
});

// 7
app.get('/q7', async (req, res) => {
  const sql = `
    SELECT
      p.first_name AS PFName,
      p.last_name  AS PLName,
      r.flight_id  AS RFid,
      r.class      AS RClass,
      f.status     AS FStatus
    FROM Reservations r
    JOIN Passengers p ON r.passenger_id = p.passenger_id
    JOIN Flights   f ON r.flight_id     = f.flight_id
    WHERE r.class = 'First';
  `;
  try {
    res.json(await q(sql));
  } catch (e) {
    res.status(500).json({ error: e.message });
  }
});

//8 
app.get('/q8', async (req, res) => {
  const sql = `
    SELECT
      f.flight_id AS Fid,
      t.price     AS ticket_price
    FROM Flights f
    JOIN Reservations r ON f.flight_id      = r.flight_id
    JOIN Tickets      t ON r.reservation_id = t.reservation_id;
  `;
  try {
    res.json(await q(sql));
  } catch (e) {
    res.status(500).json({ error: e.message });
  }
});

// 9
app.get('/q9', async (req, res) => {
  const sql = `
    SELECT
      p.first_name     AS PFName,
      p.last_name      AS PLName,
      r.reservation_id AS Rid,
      r.flight_id      AS RFid
    FROM Passengers p
    JOIN Reservations r ON p.passenger_id = r.passenger_id
    JOIN Flights f      ON r.flight_id    = f.flight_id;
  `;
  try {
    res.json(await q(sql));
  } catch (e) {
    res.status(500).json({ error: e.message });
  }
});

//10
app.get('/q10', async (req, res) => {
  const sql = `
    SELECT 
      f.flight_id AS Fid,
      a.name      AS airline,
      f.status    AS FStat,
      dep.city    AS departure_city
    FROM Flights f
    JOIN Airlines a ON f.airline_id        = a.airline_id
    JOIN Airports dep ON f.departure_airport = dep.airport_id
    WHERE dep.city = 'Atlanta';
  `;
  try {
    res.json(await q(sql));
  } catch (e) {
    res.status(500).json({ error: e.message });
  }
});


app.listen(8081, ()=> {
   console.log("listening on http://localhost:8081"); 
});