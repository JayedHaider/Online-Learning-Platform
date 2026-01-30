// const oracledb = require('oracledb');
// const express = require('express');
// const cors = require('cors');
// const app = express();
// app.use(express.static('public'));
// app.use(cors(),express.json());
// app.listen(3001);

// async function runQuery(Query) {
//     const connection = await oracledb.getConnection({
//         user          : "PROJECT",
//         password      : 'PRO'  ,// contains the hr schema password
//         connectString : 'localhost/orclpdb'
//     });

//     const result = await connection.execute(`SELECT * FROM "PROJECT"."STUDENT"`);
//     console.log("Result is:", result.rows);
//     const data = connection.execute(Query);
//     await connection.close(); 
//     return data;
//     // await connection.close();   // Always close connections
// }

// app.get('/user/:username',async(req,res)=>{
//     const username = req.params.username;
//     const data = await runQuery(
//         `SELECT * FROM "PROJECT"."STUDENT" WHERE "NAME" = '${username}'`
//     );
//     console.log(data);
//     res.send(data.rows);
// })

// app.post('/login',async (req,res)=>{
//     console.log(req.body);
//     res.send("Hello")
// })


/*const oracledb = require('oracledb');
const express = require('express');
const cors = require('cors');
const bodyParser = require('body-parser');
const app = express();

app.use(express.static('public'));
app.use(cors());
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));

app.listen(3001);

async function runQuery(Query, params = []) {
    const connection = await oracledb.getConnection({
        user          : "PROJECT",
        password      : 'PRO',
        connectString : 'localhost/orclpdb'
    });
    
    const result = await connection.execute(Query, params);
    await connection.close();
    return result;
}

app.get('/user/:username', async(req, res) => {
    const username = req.params.username;
    const data = await runQuery(
        `SELECT * FROM "PROJECT"."STUDENT" WHERE "NAME" = :username, [username]`
    );
    console.log(data);
    res.send(data.rows);
});

app.post('/login', async (req, res) => {
    console.log(req.body);
    const {user, pass} = req.body;
    // TODO: Validate and handle login logic here
    res.send("Hello");
    bindParam=[user,pass]
    const data = await runQuery(
        `SELECT * FROM "PROJECT"."STUDENT" WHERE "USERNAME" = :user AND "PASSWORD" = :pass`,bindParam
    );
  console.log(data);
});*/

const bcrypt = require('bcrypt');
const oracledb = require('oracledb');
const express = require('express');
const cors = require('cors');
const bodyParser = require('body-parser');
const app = express();

app.use(express.static('public'));
app.use(cors());
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));

app.listen(3001);

// async function runQuery(Query, params = []) {
//     let connection;

//     try {
//         connection = await oracledb.getConnection({
//             user: "PROJECT",
//             password: 'PRO',
//             connectString: 'localhost/orclpdb'
//         });
    
//         const result = await connection.execute(Query, params);
//         return result;

//     } catch (error) {
//         console.error("Error executing query", error);
//         throw error;

//     } finally {
//         if (connection) {
//             try {
//                 await connection.close();
//             } catch (err) {
//                 console.error("Error closing connection", err);
//             }
//         }
//     }
// }

async function runQuery(Query) {
    const connection = await oracledb.getConnection({
        user          : "PROJECT",
        password      : 'PRO'  ,// contains the hr schema password
        connectString : 'localhost/orclpdb'
    });
    //await connection.setAutoCommit(true);
    console.log(Query ," in runQuery  ");
    //const result = await connection.execute(Query/*,{autoCommit : false},params,{autoCommit : true}*/);
    const result = await connection.execute(Query);
    //console.log(a,"  ",b);
    //const result = await connection.execute(`SELECT * FROM "PROJECT"."STUDENT" WHERE "USERNAME" = "abcd"`);
    //console.log("Result is:", result.rows);
    //const data =await connection.execute(Query);
    await connection.commit();
    await connection.close(); 
    return result;
    //return data;
    // await connection.close();   // Always close connections
}

app.get('/user/:username', async (req, res) => {
    try {
        const username = req.params.username;
        const data = await runQuery(
            `SELECT * FROM "PROJECT"."STUDENT" WHERE "NAME" = :username, [username]`
        );
        console.log(data);
        res.send(data.rows);
    } catch (error) {
        res.status(500).send("Error querying the database");
    }
});

app.post('/login', async (req, res) => {
    try {
        console.log(req.body);
        const { user, password } = req.body;


        //const bindParam = {user: user, pass:pass};
        //const query=`SELECT * FROM "PROJECT"."STUDENT" WHERE "USERNAME" = '${user}' AND "PASSWORD" = '${password}'`;
        const query=`SELECT * FROM "PROJECT"."STUDENT" WHERE "USERNAME" = '${user}'`;
        console.log(query);
        //const data = await runQuery(query,user,password);
        const data = await runQuery(query);
        console.log(data.rows);
        const pass = data.rows[0][10];
        console.log(pass);
        const match = await bcrypt.compare(password,pass);
        console.log(match);
        if(match === true)
        {
            res.send(data.rows);
        }
        else
        {
            window.alert('Sorry, Username And password didnot Match');
            res.status(403).send("Error querying the database");
                
        }
        console.log("end");
        //res.send(data.rows);
        // TODO: Validate and handle login logic based on the result
        //res.send("Hello");

    } catch (error) {
        res.status(500).send("Error querying the database");
    }
});

app.post('/Dashboard', async (req, res) => {
    try {
        console.log(req.body);
        const  {Course}  = req.body;
        console.log(Course);
        //const bindParam = {user: user, pass:pass};
        //const query=`SELECT * FROM "PROJECT"."COURSE" WHERE "COURSE_ID" = '${Course}'`;
        const query=`SELECT * FROM "PROJECT"."COURSE"`;
        console.log(query);
        const data = await runQuery(query);

        console.log(data.rows);
        console.log("end");
        res.send(data.rows);
        // TODO: Validate and handle login logic based on the result
        //res.send("Hello");

    } catch (error) {
        res.status(500).send("Error querying the database");
    }
});

app.post('/Tutor', async (req, res) => {
    try {
        console.log(req.body);
        const  {Tution}  = req.body;
        console.log(Tution);
        //const bindParam = {user: user, pass:pass};
       // const query=`SELECT * FROM "PROJECT"."INSTRUCTOR" WHERE "INSTRUCTOR_ID" = '${Tution}'`;
       const query=`SELECT * FROM "PROJECT"."INSTRUCTOR"`; 
       console.log(query);
        const data = await runQuery(query);

        console.log(data.rows);
        console.log("end");
        res.send(data.rows);
        // TODO: Validate and handle login logic based on the result
        //res.send("Hello");

    } catch (error) {
        res.status(500).send("Error querying the database");
    }
});

app.post('/sign', async (req, res) => {
    try {
        console.log(req.body);
        const  {Sid, Name,Email,Gender,Institution, Contact, Dob,Guardian, Standard,  Username,   Newpass}  = req.body;
        console.log(Sid,
            Name,
            Email,
            Gender,
            Institution,
            Contact,
            Dob,
            Guardian,
            Standard,
            Username,
            Newpass);
        //const bindParam = {user: user, pass:pass};
        //Dob = TO_DATE(Dob,'DD-MON-YYYY');
        console.log(Dob,"THIS IS DOB");
        const pass = await bcrypt.hash(Newpass, 10);
        const query =`INSERT INTO "PROJECT"."STUDENT" ("STUDENT_ID", "NAME", "EMAIL", "GENDER", "INSTITUTION", "CONTACT_NUMBER", "DOB", "GUARDIAN_NAME", "STANDARD", "USERNAME", "PASSWORD") VALUES
         ('${Sid}','${Name}','${Email}','${Gender}','${Institution}','${Contact}','${Dob}','${Guardian}','${Standard}','${Username}','${pass}')`;
       // const query =`INSERT INTO "PROJECT"."STUDENT" ("STUDENT_ID", "NAME", "EMAIL", "GENDER", "INSTITUTION", "CONTACT_NUMBER", "DOB", "GUARDIAN_NAME", "STANDARD", "USERNAME", "PASSWORD") VALUES (:Sid,:Name,:Email,:Gender,:Institution,:Contact,:Dob,:Guardian,:Standard,Username,:Newpass)`;
        console.log(query);
        const bindparams = {
            Sid : Sid,
             Name : Name,
             Email : Email,
             Gender : Gender,
             Institution : Institution,
             Contact : Contact,
             Dob : Dob,
             Guardian : Guardian,
             Standard : Standard,
             Username : Username,
             Newpass : Newpass
        };
        const data = await runQuery(query);  
        //console.log(data);
        //query = `SELECT * FROM "PROJECT"."STUDENT" WHERE "STUDENT_ID" = '${Sid}'`;
        //const query1 = `SELECT * FROM "PROJECT"."STUDENT" WHERE "STUDENT_ID" = '${Sid}'`;
        console.log("end");
        //const data1 = await runQuery(query1);
        //console.log(data1.rows);
        //res.send(data.rows);
        // TODO: Validate and handle login logic based on the result
        res.send("Hello");

    } catch (error) {
        res.status(500).send("Error querying the database");
    }
});

app.post('/Userchange', async (req, res) => {
    try {
        console.log(req.body);
        const  {User,PrevUser,Sid}  = req.body;
        //console.log(Tution);
        //const bindParam = {user: user, pass:pass};
        const query=`UPDATE "PROJECT"."STUDENT"
        SET "USERNAME" = '${User}'
        WHERE "STUDENT_ID" = '${Sid}' AND "USERNAME" = '${PrevUser}'`;
        console.log(query);
        const data = await runQuery(query);

        //console.log(data.rows);
        console.log("end");
        //res.send(data.rows);
        // TODO: Validate and handle login logic based on the result
        res.send("Hello");

    } catch (error) {
        res.status(500).send("Error querying the database");
    }
});

app.post('/Passwordchange', async (req, res) => {
    try {
        console.log(req.body);
        const  {Password, PrevPass,Sid}  = req.body;
        //console.log(Tution);
        //const bindParam = {user: user, pass:pass};
        const query1=`SELECT * FROM "PROJECT"."STUDENT" WHERE "STUDENT_ID" = '${Sid}'`;
        console.log(query1);
        const data1 = await runQuery(query1);
        const passw = data1.rows[0][10];
        const pass = await bcrypt.hash(Password, 10);
        console.log(pass);
        const match = await bcrypt.compare(PrevPass,passw);
        console.log(match);
        if(match === true)
        {
            const query=`UPDATE "PROJECT"."STUDENT"
        SET "PASSWORD" = '${pass}'
        WHERE "STUDENT_ID" = '${Sid}'`;
        console.log(query);
        const data = await runQuery(query);
            res.send(data.rows);
        }
        else
        {
            window.alert('Sorry, Username And password didnot Match');
            res.status(403).send("Error querying the database");
                
        }
        //console.log(data.rows);
        console.log("end");
        //res.send(data.rows);
        // TODO: Validate and handle login logic based on the result
        //res.send("Hello");

    } catch (error) {
        res.status(500).send("Error querying the database");
    }
});

app.post('/CurrentTutor', async (req, res) => {
    try {
        console.log(req.body);
        const  {S_ID}  = req.body;
        //console.log(Tution);
        //const bindParam = {user: user, pass:pass};
        const query=`SELECT "STUDENT_ID", "TUTOR_COUNT"('${S_ID}')
        FROM "PROJECT"."STUDENT"
        WHERE "STUDENT_ID" = '${S_ID}'`;
        console.log(query);
        const data = await runQuery(query);

        console.log(data.rows);
        console.log("end");
        res.send(data.rows);
        // TODO: Validate and handle login logic based on the result
        //res.send("Hello");

    } catch (error) {
        res.status(500).send("Error querying the database");
    }
});

app.post('/Exam', async (req, res) => {
    try {
        console.log(req.body);
        const  {S_ID}  = req.body;
        //console.log(Tution);
        //const bindParam = {user: user, pass:pass};
        const query=`SELECT "E"."EXAM_DATE" AS "EXAM_DATE","E"."STARTING" AS "STARTING_TIME", "C"."COURSE_NAME" AS "COURSE_TITLE",
         "E"."DURATION" AS "DURATION", "E"."TOTAL_MARKS" AS "FULL_MARK"
        FROM "PROJECT"."EXAM" "E" JOIN  "PROJECT"."COURSE" "C"
        ON("E"."COURSE_ID" = "C"."COURSE_ID")
        JOIN "PROJECT"."TAKE" "T" 
        ON("C"."COURSE_ID" = "T"."COURSE_ID")
        JOIN "PROJECT"."STUDENT" "S"
        ON("S"."STUDENT_ID" = "T"."STUDENT_ID")
        WHERE "S"."STUDENT_ID" = '${S_ID}'`;
        console.log(query);
        const data = await runQuery(query);

        console.log(data.rows);
        console.log("end");
        res.send(data.rows);
        // TODO: Validate and handle login logic based on the result
        //res.send("Hello");

    } catch (error) {
        res.status(500).send("Error querying the database");
    }
});
app.post('/Due', async (req, res) => {
    try {
        console.log(req.body);
        const  {S_ID}  = req.body;
        //console.log(Tution);
        //const bindParam = {user: user, pass:pass};
        const query=`SELECT "STUDENT_ID" , "TOTAL_DUE"('${S_ID}')
        FROM "PROJECT"."STUDENT"
        WHERE "STUDENT_ID" = '${S_ID}'`;
        console.log(query);
        const data = await runQuery(query);

        console.log(data.rows);
        console.log("end");
        res.send(data.rows);
        // TODO: Validate and handle login logic based on the result
        //res.send("Hello");

    } catch (error) {
        res.status(500).send("Error querying the database");
    }
});

app.post('/Tutordetails', async (req, res) => {
    try {
        console.log(req.body);
        const  {S_ID}  = req.body;
        //console.log(Tution);
        //const bindParam = {user: user, pass:pass};
        const query=`SELECT "I"."NAME" AS "NAME", "I"."EXPERIENCE" AS "EXPERIENCE", "I"."EMAIL" AS "EMAIL",
        "T"."START_DATE" AS "START_DATE", "T"."TUTORING_FEE" AS "TUTORING_FEE", "T"."REVIEW" AS "REVIEW",
         "I"."INSTRUCTOR_ID", "T"."STUDENT_ID"
        FROM "PROJECT"."INSTRUCTOR" "I" JOIN "PROJECT"."R_TUTORING" "T"
        ON("T"."INSTRUCTOR_ID" = "I"."INSTRUCTOR_ID")
        WHERE "T"."STUDENT_ID" = '${S_ID}'`;
        console.log(query);
        const data = await runQuery(query);

        console.log(data.rows);
        console.log("end");
        res.send(data.rows);
        // TODO: Validate and handle login logic based on the result
        //res.send("Hello");

    } catch (error) {
        res.status(500).send("Error querying the database");
    }
});

app.post('/Lecture', async (req, res) => {
    try {
        console.log(req.body);
        const  {S_ID}  = req.body;
        //console.log(Tution);
        //const bindParam = {user: user, pass:pass};
        const query=`SELECT "L"."TOPIC" AS "TOPIC", "L"."LECTURE_DATE" AS "TENTATIVE_DATE", "L"."START_TIME" AS "STARTING" , 
        "L"."DURATION" AS "LECTURE_DURATION" ,"I"."NAME" AS "INSTRUCTOR_NAME",
        "I"."EXPERIENCE" AS "EXPERIENCE_IN_TEACHING", "I"."RATING" AS "TEACHER_RATING", "R"."STUDENT_REVIEW" AS "STUDENT_REVIEW"
        FROM "PROJECT"."LECTURE" "L" JOIN "PROJECT"."R_TEACH" "R"
        ON("L"."COURSE_ID" = "R"."COURSE_ID") JOIN
        "PROJECT"."INSTRUCTOR" "I" ON("R"."INSTRUCTOR_ID" = "I"."INSTRUCTOR_ID")
        JOIN "PROJECT"."TAKE" "T" ON("L"."COURSE_ID" = "T"."COURSE_ID")
        WHERE "T"."STUDENT_ID" = '${S_ID}'
        GROUP BY ("L"."TOPIC" , "L"."LECTURE_DATE", "L"."START_TIME" , "L"."DURATION" , "I"."NAME",
        "I"."EXPERIENCE", "I"."RATING", "R"."STUDENT_REVIEW")
        `;
        console.log(query);
        const data = await runQuery(query);

        console.log(data.rows);
        console.log("end");
        res.send(data.rows);
        // TODO: Validate and handle login logic based on the result
        //res.send("Hello");

    } catch (error) {
        res.status(500).send("Error querying the database");
    }
});

app.post('/Duedetails', async (req, res) => {
    try {
        console.log(req.body);
        const  {S_ID}  = req.body;
        //console.log(Tution);
        //const bindParam = {user: user, pass:pass};
        const query=` SELECT "P"."COURSE_ID" AS "COURSE_ID", (SELECT "COURSE_NAME"
            FROM "PROJECT"."COURSE" "C" WHERE "P"."COURSE_ID" = "C"."COURSE_ID") AS "COURSE_TITLE",
           (SELECT "D"."DUE_AMOUNT"
           FROM "PROJECT"."DUE_PAYMENT" "D"
            WHERE "P"."DUE_ID" = "D"."DUE_ID") AS "DUE_AMOUNT", "P"."RECENT_TRANSACTION" AS "RECENT_TRANSACTION", 
            (SELECT "D"."DEADLINE"
           FROM "PROJECT"."DUE_PAYMENT" "D"
            WHERE "P"."DUE_ID" = "D"."DUE_ID") AS "DEADLINE"
            FROM "PROJECT"."R_PENDING" "P"
            WHERE "P"."DUE_ID" IN (SELECT "D"."DUE_ID"
            FROM "PROJECT"."DUE_PAYMENT" "D") AND "P"."STUDENT_ID" = '${S_ID}'`;
        console.log(query);
        const data = await runQuery(query);

        console.log(data.rows);
        console.log("end");
        res.send(data.rows);
        // TODO: Validate and handle login logic based on the result
        //res.send("Hello");

    } catch (error) {
        res.status(500).send("Error querying the database");
    }
});

app.post('/Result', async (req, res) => {
    try {
        console.log(req.body);
        const  {S_ID}  = req.body;
        //console.log(Tution);
        //const bindParam = {user: user, pass:pass};
        const query=`SELECT "R"."TITLE", "R"."TOTAL_MARKS", "R"."OBTAINED_MARK", "R"."REMARKS"
        FROM "PROJECT"."STUDENT" "S" ,(SELECT "R"."RESULT_ID", "R"."TITLE", "R"."TOTAL_MARKS", "R"."OBTAINED_MARK", "R"."REMARKS"
        FROM "PROJECT"."RESULT" "R") R , (SELECT "P"."STUDENT_ID", "P"."RESULT_ID"
        FROM "PROJECT"."R_PERFORMANCE" "P") "P"
        WHERE "S"."STUDENT_ID" = "P"."STUDENT_ID" AND "P"."RESULT_ID" = "R"."RESULT_ID" AND "S"."STUDENT_ID" = '${S_ID}' `;
        console.log(query);
        const data = await runQuery(query);

        console.log(data.rows);
        console.log("end");
        res.send(data.rows);
        // TODO: Validate and handle login logic based on the result
        //res.send("Hello");

    } catch (error) {
        res.status(500).send("Error querying the database");
    }
});

app.post('/instructorlogin', async (req, res) => {
    try {
        console.log(req.body);
        const {Instructor, password}  = req.body;


        //const bindParam = {user: user, pass:pass};
        //const query=`SELECT * FROM "PROJECT"."INSTRUCTOR" WHERE "USERNAME" = '${Instructor}' AND "PASSWORD" = '${password}'`;
        //console.log(query);
        //const data = await runQuery(query);
        const query=`SELECT * FROM "PROJECT"."INSTRUCTOR" WHERE "EMAIL" = '${Instructor}'`;
        console.log(query);
        //const data = await runQuery(query,user,password);
        const data = await runQuery(query);
        console.log(data.rows);
        const pass = data.rows[0][7];
        console.log(pass);
        const match = await bcrypt.compare(password,pass);
        console.log(match);
        if(match === true)
        {
            res.send(data.rows);
        }
        else
        {
            res.status(403).send("Error querying the database");    
        }
        console.log(data.rows);
        console.log("end");
        //res.send(data.rows);
        // TODO: Validate and handle login logic based on the result
        //res.send("Hello");

    } catch (error) {
        res.status(500).send("Error querying the database");
    }
});

app.post('/Addtutor', async (req, res) => {
    try {
        console.log(req.body);
        const {S_ID, Tutor, Amount}  = req.body;


        //const bindParam = {user: user, pass:pass};
        const query=`INSERT INTO "PROJECT"."TUTOR_REQUEST" ("STUDENT_ID", "INSTRUCTOR_ID", "PROPOSED_SALARY") VALUES ('${S_ID}','${Tutor}','${Amount}')`;
        console.log(query);
        const data = await runQuery(query);

        //console.log(data.rows);
        console.log("end");
        res.send("Hello");
        // TODO: Validate and handle login logic based on the result
        //res.send("Hello");

    } catch (error) {
        res.status(500).send("Error querying the database");
    }
});

app.post('/Instructorrequest', async (req, res) => {
    try {
        console.log(req.body);
        const  {I_ID}  = req.body;
        //console.log(Tution);
        //const bindParam = {user: user, pass:pass};
        const query=`SELECT (SELECT "STUDENT_ID"
            FROM "PROJECT"."STUDENT" WHERE "STUDENT_ID" = "R"."STUDENT_ID") AS "STUDENT_ID",
            (SELECT "NAME"
            FROM "PROJECT"."STUDENT" WHERE "STUDENT_ID" = "R"."STUDENT_ID") AS "STUDENT_NAME", 
            (SELECT "INSTITUTION"
            FROM "PROJECT"."STUDENT" WHERE "STUDENT_ID" = "R"."STUDENT_ID") AS "STUDENT_INSTITUTION",
            "R"."PROPOSED_SALARY" AS "OFFERED_SALARY",
            (SELECT "INSTRUCTOR_ID"
            FROM "PROJECT"."INSTRUCTOR" WHERE "INSTRUCTOR_ID" = '${I_ID}') AS "INSTRUCTOR_ID"
            FROM "PROJECT"."TUTOR_REQUEST" "R", (SELECT "INSTRUCTOR_ID" 
            FROM "PROJECT"."INSTRUCTOR") "I"
            WHERE "I"."INSTRUCTOR_ID" = '${I_ID}' AND "I"."INSTRUCTOR_ID" = "R"."INSTRUCTOR_ID"`;
        console.log(query);
        const data = await runQuery(query);

        console.log(data.rows);
        console.log("end");
        res.send(data.rows);
        // TODO: Validate and handle login logic based on the result
        //res.send("Hello");

    } catch (error) {
        res.status(500).send("Error querying the database");
    }
});

app.post('/Instructorresponse', async (req, res) => {
    try {
        console.log(req.body);
        //const {S_ID, Tutor, Amount}  = req.body;
        const  {S_ID,I_ID,Amount}  = req.body;

        //const bindParam = {user: user, pass:pass};
        const query=`DELETE FROM "PROJECT"."TUTOR_REQUEST"
        WHERE "STUDENT_ID" = '${S_ID}' AND "INSTRUCTOR_ID" = '${I_ID}'`;
        //console.log(query);
        const data = await runQuery(query);
       const query1 = `SELECT (SELECT "STUDENT_ID"
       FROM "PROJECT"."STUDENT" WHERE "STUDENT_ID" = "R"."STUDENT_ID") AS "STUDENT_ID",
       (SELECT "NAME"
       FROM "PROJECT"."STUDENT" WHERE "STUDENT_ID" = "R"."STUDENT_ID") AS "STUDENT_NAME", 
       (SELECT "INSTITUTION"
       FROM "PROJECT"."STUDENT" WHERE "STUDENT_ID" = "R"."STUDENT_ID") AS "STUDENT_INSTITUTION",
       "R"."PROPOSED_SALARY" AS "OFFERED_SALARY",
       (SELECT "INSTRUCTOR_ID"
       FROM "PROJECT"."INSTRUCTOR" WHERE "INSTRUCTOR_ID" = '${I_ID}') AS "INSTRUCTOR_ID"
       FROM "PROJECT"."TUTOR_REQUEST" "R", (SELECT "INSTRUCTOR_ID" 
       FROM "PROJECT"."INSTRUCTOR") "I"
       WHERE "I"."INSTRUCTOR_ID" = '${I_ID}' AND "I"."INSTRUCTOR_ID" = "R"."INSTRUCTOR_ID"`;
       const data1 = await runQuery(query1); 
       console.log(data1.rows);
        console.log("end");
       const query2 = `INSERT INTO "PROJECT"."R_TUTORING"("STUDENT_ID","INSTRUCTOR_ID","START_DATE","TUTORING_FEE") VALUES('${S_ID}','${I_ID}',SYSDATE,'${Amount}')`
       const  data2 = await runQuery(query2);
       res.send(data1.rows);
        // TODO: Validate and handle login logic based on the result
        //res.send("Hello");

    } catch (error) {
        res.status(500).send("Error querying the database");
    }
});

app.post('/Instructorcurrentcourse', async (req, res) => {
    try {
        console.log(req.body);
        const  {I_ID}  = req.body;
        //console.log(Tution);
        //const bindParam = {user: user, pass:pass};
        const query=`SELECT "I"."INSTRUCTOR_ID","C"."COURSE_ID" AS "COURSE_ID", "C"."COURSE_NAME" AS "COURSE_TITLE",
        "T"."TIMES_TAKEN" AS "TIMES_TAKEN"  
        FROM "PROJECT"."INSTRUCTOR" "I", (SELECT "COURSE_ID", "INSTRUCTOR_ID","TIMES_TAKEN"
        FROM "PROJECT"."R_TEACH") "T", (SELECT "COURSE_NAME", "COURSE_ID"
        FROM "PROJECT"."COURSE") C
        WHERE "I"."INSTRUCTOR_ID" = "T"."INSTRUCTOR_ID" AND "C"."COURSE_ID" = "T"."COURSE_ID" AND "I"."INSTRUCTOR_ID" = '${I_ID}'`;
        console.log(query);
        const data = await runQuery(query);

        console.log(data.rows);
        console.log("end");
        res.send(data.rows);
        // TODO: Validate and handle login logic based on the result
        //res.send("Hello");

    } catch (error) {
        res.status(500).send("Error querying the database");
    }
});

app.post('/Instructorquestion', async (req, res) => {
    try {
        console.log(req.body);
        const  {C_ID}  = req.body;
        //console.log(Tution);
        //const bindParam = {user: user, pass:pass};
        const query=`SELECT "CHAPTER", "TOPIC", "QUESTION", "ANSWER","YEAR"
        FROM "PROJECT"."QUESTON_BANK"
        WHERE "COURSE_ID" = '${C_ID}'`;
        console.log(query);
        const data = await runQuery(query);

        console.log(data.rows);
        console.log("end");
        res.send(data.rows);
        // TODO: Validate and handle login logic based on the result
        //res.send("Hello");

    } catch (error) {
        res.status(500).send("Error querying the database");
    }
});

app.post('/Authoritylogin', async (req, res) => {
    try {
        console.log(req.body);
        const { Authority, password } = req.body;


        //const bindParam = {user: user, pass:pass};
        //const query=`SELECT * FROM "PROJECT"."AUTHORITY" WHERE "USERNAME" = '${Authority}' AND "PASSWORD" = '${password}'`;
        const query=`SELECT * FROM "PROJECT"."AUTHORITY" WHERE "EMAIL" = '${Authority}'`;
        console.log(query);
        //const data = await runQuery(query,user,password);
        const data = await runQuery(query);
        console.log(data.rows);
        const pass = data.rows[0][6];
        console.log(pass);
        const match = await bcrypt.compare(password,pass);
        console.log(match);
        if(match === true)
        {
            res.send(data.rows);
        }
        else
        {
            res.status(403).send("Error querying the database");    
        }
        console.log(query);
        //const data = await runQuery(query);

        //console.log(data.rows);
        //console.log("end");
        //res.send(data.rows);
        // TODO: Validate and handle login logic based on the result
        //res.send("Hello");

    } catch (error) {
        res.status(500).send("Error querying the database");
    }
});

app.post('/Addcourse', async (req, res) => {
    try {
        console.log(req.body);
        const {S_ID,Course, Amount}  = req.body;


        //const bindParam = {user: user, pass:pass};
        const query=`INSERT INTO "PROJECT"."COURSE_REQUEST" ("STUDENT_ID", "COURSE_ID", "GIVEN_PAYMENT") VALUES ('${S_ID}','${Course}','${Amount}')`;
        console.log(query);
        const data = await runQuery(query);

        //console.log(data.rows);
        console.log("end");
        res.send("Hello");
        // TODO: Validate and handle login logic based on the result
        //res.send("Hello");

    } catch (error) {
        res.status(500).send("Error querying the database");
    }
});

app.post('/Authorityrequest', async (req, res) => {
    try {
        console.log(req.body);
        //const  {I_ID}  = req.body;
        //console.log(Tution);
        //const bindParam = {user: user, pass:pass};
        const query=`SELECT "S"."STUDENT_ID","S"."NAME","C"."COURSE_ID", "C"."COURSE_NAME",
         "C"."ENROLLMENT", "C"."REGISTRATION_FEES", "R"."GIVEN_PAYMENT"
        FROM "PROJECT"."STUDENT" "S", (SELECT "COURSE_ID","COURSE_NAME", "ENROLLMENT", "REGISTRATION_FEES"
        FROM "PROJECT"."COURSE") "C", (SELECT "STUDENT_ID", "COURSE_ID","GIVEN_PAYMENT" FROM "PROJECT"."COURSE_REQUEST") "R"
        WHERE "S"."STUDENT_ID" = "R"."STUDENT_ID" AND "C"."COURSE_ID" = "R"."COURSE_ID"`;
        console.log(query);
        const data = await runQuery(query);

        console.log(data.rows);
        console.log("end");
        res.send(data.rows);
        // TODO: Validate and handle login logic based on the result
        //res.send("Hello");

    } catch (error) {
        res.status(500).send("Error querying the database");
    }
});

app.post('/Authorityresponse', async (req, res) => {
    try {
        console.log(req.body);
        //const {S_ID, Tutor, Amount}  = req.body;
        const  {S_ID,C_ID,}  = req.body;

        //const bindParam = {user: user, pass:pass};
        const query=`DELETE FROM "PROJECT"."COURSE_REQUEST"
        WHERE "STUDENT_ID" = '${S_ID}' AND "COURSE_ID" = '${C_ID}'`;
        //console.log(query);
        const data = await runQuery(query);
       /*const query1 = `SELECT (SELECT "STUDENT_ID"
       FROM "PROJECT"."STUDENT" WHERE "STUDENT_ID" = "R"."STUDENT_ID") AS "STUDENT_ID",
       (SELECT "NAME"
       FROM "PROJECT"."STUDENT" WHERE "STUDENT_ID" = "R"."STUDENT_ID") AS "STUDENT_NAME", 
       (SELECT "INSTITUTION"
       FROM "PROJECT"."STUDENT" WHERE "STUDENT_ID" = "R"."STUDENT_ID") AS "STUDENT_INSTITUTION",
       "R"."PROPOSED_SALARY" AS "OFFERED_SALARY",
       (SELECT "INSTRUCTOR_ID"
       FROM "PROJECT"."INSTRUCTOR" WHERE "INSTRUCTOR_ID" = '${I_ID}') AS "INSTRUCTOR_ID"
       FROM "PROJECT"."TUTOR_REQUEST" "R", (SELECT "INSTRUCTOR_ID" 
       FROM "PROJECT"."INSTRUCTOR") "I"
       WHERE "I"."INSTRUCTOR_ID" = '${I_ID}' AND "I"."INSTRUCTOR_ID" = "R"."INSTRUCTOR_ID"`;
       const data1 = await runQuery(query1); 
       console.log(data1.rows);*/
        console.log("end");
       const query2 = `INSERT INTO "PROJECT"."TAKE"("STUDENT_ID","COURSE_ID","START_DATE") VALUES('${S_ID}','${C_ID}',SYSDATE)`
       const  data2 = await runQuery(query2);
       res.send(data2.rows);
        // TODO: Validate and handle login logic based on the result
        //res.send("Hello");

    } catch (error) {
        res.status(500).send("Error querying the database");
    }
});

app.post('/Createcourse', async (req, res) => {
    try {
        console.log(req.body);
        const  {Cid, C_Name,Date, Fees,Class,Duration}  = req.body;
        //console.log(Tution);
        //const bindParam = {user: user, pass:pass};
        const query=`BEGIN
        "ADD_COURSE"('${Cid}','${C_Name}','${Date}','${Fees}','${Class}','${Duration}');
        END;`;
        console.log(query);
        const data = await runQuery(query);

        console.log(data.rows);
        console.log("end");
        res.send(data.rows);
        // TODO: Validate and handle login logic based on the result
        //res.send("Hello");

    } catch (error) {
        res.status(500).send("Error querying the database");
    }
});

app.post('/Authoritycourse', async (req, res) => {
    try {
        console.log(req.body);
        //const  {Cid, C_Name,Date, Fees,Class,Duration}  = req.body;
        //console.log(Tution);
        //const bindParam = {user: user, pass:pass};
        const query=`SELECT * FROM "PROJECT"."COURSE"`;
        console.log(query);
        const data = await runQuery(query);

        console.log(data.rows);
        console.log("end");
        res.send(data.rows);
        // TODO: Validate and handle login logic based on the result
        //res.send("Hello");

    } catch (error) {
        res.status(500).send("Error querying the database");
    }
});

app.post('/Authoritystudent', async (req, res) => {
    try {
        console.log(req.body);
        //const  {Cid, C_Name,Date, Fees,Class,Duration}  = req.body;
        //console.log(Tution);
        //const bindParam = {user: user, pass:pass};
        const query=`SELECT "STUDENT_ID", "NAME", "EMAIL", "GENDER", 
        "INSTITUTION", "CONTACT_NUMBER", "DOB", "STANDARD"
        FROM "PROJECT"."STUDENT"`;
        console.log(query);
        const data = await runQuery(query);

        console.log(data.rows);
        console.log("end");
        res.send(data.rows);
        // TODO: Validate and handle login logic based on the result
        //res.send("Hello");

    } catch (error) {
        res.status(500).send("Error querying the database");
    }
});

app.post('/Searchstudent', async (req, res) => {
    try {
        console.log(req.body);
        const  {Name}  = req.body;
        //console.log(Tution);
        //const bindParam = {user: user, pass:pass};
        const query=`SELECT "STUDENT_ID", "NAME", "EMAIL", "GENDER", 
        "INSTITUTION", "CONTACT_NUMBER", "DOB", "STANDARD"
        FROM "PROJECT"."STUDENT"
        WHERE "NAME" LIKE '%${Name}%'`;
        console.log(query);
        const data = await runQuery(query);

        console.log(data.rows);
        console.log("end");
        res.send(data.rows);
        // TODO: Validate and handle login logic based on the result
        //res.send("Hello");

    } catch (error) {
        res.status(500).send("Error querying the database");
    }
});

app.post('/Searchcourse', async (req, res) => {
    try {
        console.log(req.body);
        const  {Course}  = req.body;
        //console.log(Tution);
        //const bindParam = {user: user, pass:pass};
        const query=`SELECT * FROM "PROJECT"."COURSE"
        WHERE "COURSE_NAME" LIKE '%${Course}%'`;
        console.log(query);
        const data = await runQuery(query);

        console.log(data.rows);
        console.log("end");
        res.send(data.rows);
        // TODO: Validate and handle login logic based on the result
        //res.send("Hello");

    } catch (error) {
        res.status(500).send("Error querying the database");
    }
});

app.post('/Instructorcurrentstudent', async (req, res) => {
    try {
        console.log(req.body);
        const  {I_ID}  = req.body;
        //console.log(Tution);
        //const bindParam = {user: user, pass:pass};
        const query=`SELECT "INSTRUCTOR_ID", "STUDENT_COUNT"('${I_ID}')
        FROM "PROJECT"."INSTRUCTOR"
        WHERE "INSTRUCTOR_ID" = '${I_ID}'`;
        console.log(query);
        const data = await runQuery(query);

        console.log(data.rows);
        console.log("end");
        res.send(data.rows);
        // TODO: Validate and handle login logic based on the result
        //res.send("Hello");

    } catch (error) {
        res.status(500).send("Error querying the database");
    }
});

app.post('/Instructorcurrentstudentdetails', async (req, res) => {
    try {
        console.log(req.body);
        const  {I_ID}  = req.body;
        //console.log(Tution);
        //const bindParam = {user: user, pass:pass};
        const query=`SELECT "S"."STUDENT_ID", "I"."INSTRUCTOR_ID", "S"."NAME", "S"."EMAIL", "S"."INSTITUTION","S"."STANDARD",
         "T"."START_DATE", "T"."TUTORING_FEE", "T"."REVIEW"
        FROM "PROJECT"."INSTRUCTOR" "I" JOIN "PROJECT"."R_TUTORING" "T"
        ON ("I"."INSTRUCTOR_ID" = "T"."INSTRUCTOR_ID")
        JOIN "PROJECT"."STUDENT" "S" 
        ON("S"."STUDENT_ID" = "T"."STUDENT_ID")
        WHERE "I"."INSTRUCTOR_ID" = '${I_ID}'`;
        console.log(query);
        const data = await runQuery(query);

        console.log(data.rows);
        console.log("end");
        res.send(data.rows);
        // TODO: Validate and handle login logic based on the result
        //res.send("Hello");

    } catch (error) {
        res.status(500).send("Error querying the database");
    }
});

app.post('/Instructorendtutoring', async (req, res) => {
    try {
        console.log(req.body);
        const  {S_ID,I_ID}  = req.body;
        //console.log(Tution);
        //const bindParam = {user: user, pass:pass};
        const query=`BEGIN
        "DELETE_TUITION"('${S_ID}', '${I_ID}');
        END;`;
        console.log(query);
        const data = await runQuery(query);

        console.log(data.rows);
        console.log("end");
        res.send(data.rows);
        // TODO: Validate and handle login logic based on the result
        //res.send("Hello");

    } catch (error) {
        res.status(500).send("Error querying the database");
    }
});

app.post('/Instructorlecture', async (req, res) => {
    try {
        console.log(req.body);
        const  {I_ID}  = req.body;
        //console.log(Tution);
        //const bindParam = {user: user, pass:pass};
        const query=`SELECT "L"."TOPIC", "L"."LECTURE_DATE", "L"."START_TIME", "L"."DURATION"
        FROM "PROJECT"."LECTURE" "L" JOIN "PROJECT"."COURSE" "C"
        ON "L"."COURSE_ID" = "C"."COURSE_ID"
        JOIN "PROJECT"."R_TEACH" "T"
        ON "T"."COURSE_ID" = "L"."COURSE_ID"
        JOIN "PROJECT"."INSTRUCTOR" "I"
        ON("I"."INSTRUCTOR_ID" = "T"."INSTRUCTOR_ID")
        WHERE "I"."INSTRUCTOR_ID" = '${I_ID}'`;
        console.log(query);
        const data = await runQuery(query);

        console.log(data.rows);
        console.log("end");
        res.send(data.rows);
        // TODO: Validate and handle login logic based on the result
        //res.send("Hello");

    } catch (error) {
        res.status(500).send("Error querying the database");
    }
});

app.post('/Guardianlogin', async (req, res) => {
    try {
        console.log(req.body);
        const  {Guardian, password}  = req.body;
        //console.log(Tution);
        //const bindParam = {user: user, pass:pass};
        //const query=`SELECT *
        //FROM "PROJECT"."GUARDIAN"
        //WHERE "USERNAME" = '${Guardian}' AND PASSWORD = '${password}'`;
        const query=`SELECT * FROM "PROJECT"."GUARDIAN" WHERE "EMAIL" = '${Guardian}'`;
        console.log(query);
        //const data = await runQuery(query,user,password);
        const data = await runQuery(query);
        console.log(data.rows);
        const pass = data.rows[0][6];
        console.log(pass);
        const match = await bcrypt.compare(password,pass);
        console.log(match);
        if(match === true)
        {
            res.send(data.rows);
        }
        else
        {
            res.status(403).send("Error querying the database");    
        }
        
        //console.log(query);
        //const data = await runQuery(query);

       // console.log(data.rows);
        console.log("end");
        //res.send(data.rows);
        // TODO: Validate and handle login logic based on the result
        //res.send("Hello");

    } catch (error) {
        res.status(500).send("Error querying the database");
    }
})

app.post('/Guardianresult', async (req, res) => {
    try {
        console.log(req.body);
        const  {G_ID}  = req.body;
        //console.log(Tution);
        //const bindParam = {user: user, pass:pass};
        const query=`SELECT "R"."TITLE", "R"."TOTAL_MARKS", "R"."OBTAINED_MARK", "R"."REMARKS"
        FROM "PROJECT"."STUDENT" "S" ,(SELECT "R"."RESULT_ID", "R"."TITLE",
         "R"."TOTAL_MARKS", "R"."OBTAINED_MARK", "R"."REMARKS"
        FROM "PROJECT"."RESULT" "R") "R" , (SELECT "P"."STUDENT_ID", "P"."RESULT_ID"
        FROM "PROJECT"."R_PERFORMANCE" "P") "P", (SELECT "GUARDIAN_ID", "STUDENT_ID"
        FROM "PROJECT"."GUARDIAN") "G"
        WHERE "S"."STUDENT_ID" = "P"."STUDENT_ID" AND "P"."RESULT_ID" = "R"."RESULT_ID" AND
         "S"."STUDENT_ID" = "G"."STUDENT_ID" AND "G"."GUARDIAN_ID" = '${G_ID}'`;
        console.log(query);
        const data = await runQuery(query);

        console.log(data.rows);
        console.log("end");
        res.send(data.rows);
        // TODO: Validate and handle login logic based on the result
        //res.send("Hello");

    } catch (error) {
        res.status(500).send("Error querying the database");
    }
});

app.post('/Guardianconcern', async (req, res) => {
    try {
        console.log(req.body);
        const  {G_ID,Question,Title}  = req.body;
        //console.log(Tution);
        //const bindParam = {user: user, pass:pass};
        const query=`BEGIN
        "QUESTION_INSERT"('${G_ID}', '${Question}','${Title}');
        END;`;
        console.log(query);
        const data = await runQuery(query);

        console.log(data.rows);
        console.log("end");
        res.send(data.rows);
        // TODO: Validate and handle login logic based on the result
        //res.send("Hello");

    } catch (error) {
        res.status(500).send("Error querying the database");
    }
});

app.post('/Authorityforum', async (req, res) => {
    try {
        console.log(req.body);
        //const  {G_ID,Question,Title}  = req.body;
        //console.log(Tution);
        //const bindParam = {user: user, pass:pass};
        const query=`SELECT "QUESTION_NO", "QUESTION", "GUARDIAN_ID"
        FROM "PROJECT"."FORUM"
        WHERE "ANSWER" IS NULL`;
        console.log(query);
        const data = await runQuery(query);
        console.log(data.rows);
        console.log("end");
        res.send(data.rows);
        // TODO: Validate and handle login logic based on the result
        //res.send("Hello");

    } catch (error) {
        res.status(500).send("Error querying the database");
    }
});

app.post('/Authorityforumanswer', async (req, res) => {
    try {
        console.log(req.body);
        const  {Q_ID,Ans}  = req.body;
        //console.log(Tution);
        //const bindParam = {user: user, pass:pass};
        const query=`UPDATE "PROJECT"."FORUM"
        SET "ANSWER" = '${Ans}'
        WHERE QUESTION_NO = '${Q_ID}'`;
        console.log(query);
        const data = await runQuery(query);
        console.log(data.rows);
        console.log("end");
        res.send(data.rows);
        // TODO: Validate and handle login logic based on the result
        //res.send("Hello");

    } catch (error) {
        res.status(500).send("Error querying the database");
    }
});

app.post('/Guardianreply', async (req, res) => {
    try {
        console.log(req.body);
        const  {G_ID}  = req.body;
        //console.log(Tution);
        //const bindParam = {user: user, pass:pass};
        const query=`SELECT "QUESTION_NO", "QUESTION", "NVL"("ANSWER",'NOT ANSWERED YET')
        FROM "PROJECT"."FORUM" "F",(SELECT "GUARDIAN_ID"
        FROM "PROJECT"."GUARDIAN") "G"
        WHERE "G"."GUARDIAN_ID" = "F"."GUARDIAN_ID" AND "G"."GUARDIAN_ID" = '${G_ID}'`;
        console.log(query);
        const data = await runQuery(query);
        console.log(data.rows);
        console.log("end");
        res.send(data.rows);
        // TODO: Validate and handle login logic based on the result
        //res.send("Hello");

    } catch (error) {
        res.status(500).send("Error querying the database");
    }
});

app.post('/Authorityupdatesalary', async (req, res) => {
    try {
        console.log(req.body);
        const  {I_ID,Amount}  = req.body;
        //console.log(Tution);
        //const bindParam = {user: user, pass:pass};
        const query=`UPDATE "PROJECT"."INSTRUCTOR"
        SET "MONTHLY_SALARY" = '${Amount}'
        WHERE "INSTRUCTOR_ID" = '${I_ID}'`;
        console.log(query);
        const data = await runQuery(query);
        console.log(data.rows);
        console.log("end");
        res.send(data.rows);
        // TODO: Validate and handle login logic based on the result
        //res.send("Hello");

    } catch (error) {
        res.status(500).send("Error querying the database");
    }
});

app.post('/Authorityupdateresult', async (req, res) => {
    try {
        console.log(req.body);
        const  {S_ID,R_ID,Title,T_mark, O_mark,Remark}  = req.body;
        //console.log(Tution);
        //const bindParam = {user: user, pass:pass};
        const query=`INSERT INTO "PROJECT"."RESULT"("RESULT_ID", "TITLE","TOTAL_MARKS","OBTAINED_MARK","REMARKS")
         VALUES('${R_ID}','${Title}','${T_mark}','${O_mark}','${Remark}')`;
        console.log(query);
        const data = await runQuery(query);
        console.log(data.rows);
        console.log("end");
        const query1=`INSERT INTO "PROJECT"."R_PERFORMANCE"("STUDENT_ID","RESULT_ID") VALUES('${S_ID}','${R_ID}')`;
        console.log(query1);
        const data1 = await runQuery(query1);
        console.log(data1.rows);
        res.send(data.rows);
        // TODO: Validate and handle login logic based on the result
        //res.send("Hello");

    } catch (error) {
        res.status(500).send("Error querying the database");
    }
});

app.post('/Authoritystatistics', async (req, res) => {
    try {
        console.log(req.body);
        //const  {S_ID,R_ID,Title,T_mark, O_mark,Remark}  = req.body;
        //console.log(Tution);
        //const bindParam = {user: user, pass:pass};
        const E_ID = 33884;
        const query=`SELECT "TOTAL_EARNING", "DUE_TOTAL", "MONTHLY_SPENDING"
        FROM "PROJECT"."AUTHORITY"
        WHERE "EMPLOYEE_ID" = '${E_ID}'`;
        console.log(query);
        const data = await runQuery(query);
        console.log(data.rows);
        console.log("end");
        //const query1=`INSERT INTO "PROJECT"."R_PERFORMANCE"("STUDENT_ID","RESULT_ID") VALUES('${S_ID}','${R_ID}')`;
        //console.log(query1);
        //const data1 = await runQuery(query1);
        //console.log(data1.rows);
        res.send(data.rows);
        // TODO: Validate and handle login logic based on the result
        //res.send("Hello");

    } catch (error) {
        res.status(500).send("Error querying the database");
    }
});

app.post('/AuthorityDuedetails', async (req, res) => {
    try {
        console.log(req.body);
        //const  {I_ID,Amount}  = req.body;
        //console.log(Tution);
        //const bindParam = {user: user, pass:pass};
        const query=`SELECT "S"."STUDENT_ID","S"."NAME","C"."COURSE_NAME",
        "C"."COURSE_ID","D"."DUE_AMOUNT","D"."DEADLINE"
        FROM "PROJECT"."DUE_PAYMENT" "D", (SELECT "STUDENT_ID", "COURSE_ID", "DUE_ID"
        FROM   "PROJECT"."R_PENDING") "P", (SELECT "STUDENT_ID", "NAME"
        FROM "PROJECT"."STUDENT") "S",(SELECT "COURSE_ID","COURSE_NAME"
        FROM "PROJECT"."COURSE") "C"
        WHERE "P"."DUE_ID" = "D"."DUE_ID" AND "P"."STUDENT_ID" = "S"."STUDENT_ID" AND "P"."COURSE_ID" = "C"."COURSE_ID"`;
        console.log(query);
        const data = await runQuery(query);
        console.log(data.rows);
        console.log("end");
        res.send(data.rows);
        // TODO: Validate and handle login logic based on the result
        //res.send("Hello");

    } catch (error) {
        res.status(500).send("Error querying the database");
    }
});

app.post('/Authorityinstructor', async (req, res) => {
    try {
        console.log(req.body);
        //const  {I_ID,Amount}  = req.body;
        //console.log(Tution);
        //const bindParam = {user: user, pass:pass};
        const query=`SELECT * 
        FROM "PROJECT"."INSTRUCTOR"`;
        console.log(query);
        const data = await runQuery(query);
        console.log(data.rows);
        console.log("end");
        res.send(data.rows);
        // TODO: Validate and handle login logic based on the result
        //res.send("Hello");

    } catch (error) {
        res.status(500).send("Error querying the database");
    }
});

app.post('/Searchinstructor', async (req, res) => {
    try {
        console.log(req.body);
        const  {Name}  = req.body;
        //console.log(Tution);
        //const bindParam = {user: user, pass:pass};
        const query=`SELECT * 
        FROM "PROJECT"."INSTRUCTOR"
        WHERE "NAME" LIKE'%${Name}%'`;
        console.log(query);
        const data = await runQuery(query);
        console.log(data.rows);
        console.log("end");
        res.send(data.rows);
        // TODO: Validate and handle login logic based on the result
        //res.send("Hello");

    } catch (error) {
        res.status(500).send("Error querying the database");
    }
});

app.post('/Instructorreject', async (req, res) => {
    try {
        console.log(req.body);
        //const {S_ID, Tutor, Amount}  = req.body;
        const  {S_ID,I_ID,Amount}  = req.body;

        //const bindParam = {user: user, pass:pass};
        const query=`DELETE FROM "PROJECT"."TUTOR_REQUEST"
        WHERE "STUDENT_ID" = '${S_ID}' AND "INSTRUCTOR_ID" = '${I_ID}'`;
        //console.log(query);
        const data = await runQuery(query);
       res.send(data.rows);
        // TODO: Validate and handle login logic based on the result
        //res.send("Hello");

    } catch (error) {
        res.status(500).send("Error querying the database");
    }
});

app.post('/Authorityreject', async (req, res) => {
    try {
        console.log(req.body);
        //const {S_ID, Tutor, Amount}  = req.body;
        const  {S_ID,C_ID,}  = req.body;

        //const bindParam = {user: user, pass:pass};
        const query=`DELETE FROM "PROJECT"."COURSE_REQUEST"
        WHERE "STUDENT_ID" = '${S_ID}' AND "COURSE_ID" = '${C_ID}'`;
        //console.log(query);
        const data = await runQuery(query);
       /*const query1 = `SELECT (SELECT "STUDENT_ID"
       FROM "PROJECT"."STUDENT" WHERE "STUDENT_ID" = "R"."STUDENT_ID") AS "STUDENT_ID",
       (SELECT "NAME"
       FROM "PROJECT"."STUDENT" WHERE "STUDENT_ID" = "R"."STUDENT_ID") AS "STUDENT_NAME", 
       (SELECT "INSTITUTION"
       FROM "PROJECT"."STUDENT" WHERE "STUDENT_ID" = "R"."STUDENT_ID") AS "STUDENT_INSTITUTION",
       "R"."PROPOSED_SALARY" AS "OFFERED_SALARY",
       (SELECT "INSTRUCTOR_ID"
       FROM "PROJECT"."INSTRUCTOR" WHERE "INSTRUCTOR_ID" = '${I_ID}') AS "INSTRUCTOR_ID"
       FROM "PROJECT"."TUTOR_REQUEST" "R", (SELECT "INSTRUCTOR_ID" 
       FROM "PROJECT"."INSTRUCTOR") "I"
       WHERE "I"."INSTRUCTOR_ID" = '${I_ID}' AND "I"."INSTRUCTOR_ID" = "R"."INSTRUCTOR_ID"`;
       const data1 = await runQuery(query1); 
       console.log(data1.rows);*/
        console.log("end");
       //const query2 = `INSERT INTO "PROJECT"."TAKE"("STUDENT_ID","COURSE_ID","START_DATE") VALUES('${S_ID}','${C_ID}',SYSDATE)`
       //const  data2 = await runQuery(query2);
       res.send(data.rows);
        // TODO: Validate and handle login logic based on the result
        //res.send("Hello");

    } catch (error) {
        res.status(500).send("Error querying the database");
    }
});

app.post('/Removestudent', async (req, res) => {
    try {
        console.log(req.body);
        //const {S_ID, Tutor, Amount}  = req.body;
        const  {S_ID}  = req.body;

        //const bindParam = {user: user, pass:pass};
        const query=`DELETE FROM "PROJECT"."STUDENT"
        WHERE "STUDENT_ID" = '${S_ID}'`;
        //console.log(query);
        const data = await runQuery(query);
       res.send(data.rows);
        // TODO: Validate and handle login logic based on the result
        //res.send("Hello");

    } catch (error) {
        res.status(500).send("Error querying the database");
    }
});

app.post('/Removeinstructor', async (req, res) => {
    try {
        console.log(req.body);
        //const {S_ID, Tutor, Amount}  = req.body;
        const  {I_ID}  = req.body;

        //const bindParam = {user: user, pass:pass};
        const query=`DELETE FROM "PROJECT"."INSTRUCTOR"
        WHERE "INSTRUCTOR_ID" = '${I_ID}'`;
        //console.log(query);
        const data = await runQuery(query);
       res.send(data.rows);
        // TODO: Validate and handle login logic based on the result
        //res.send("Hello");

    } catch (error) {
        res.status(500).send("Error querying the database");
    }
});

app.post('/Removecourse', async (req, res) => {
    try {
        console.log(req.body);
        //const {S_ID, Tutor, Amount}  = req.body;
        const  {C_ID}  = req.body;

        //const bindParam = {user: user, pass:pass};
        const query=`DELETE FROM "PROJECT"."COURSE"
        WHERE "COURSE_ID" = '${C_ID}'`;
        //console.log(query);
        const data = await runQuery(query);
       res.send(data.rows);
        // TODO: Validate and handle login logic based on the result
        //res.send("Hello");

    } catch (error) {
        res.status(500).send("Error querying the database");
    }
});

app.post('/Authoritydeletedstudent', async (req, res) => {
    try {
        console.log(req.body);
        //const {S_ID, Tutor, Amount}  = req.body;
        //const  {C_ID}  = req.body;

        //const bindParam = {user: user, pass:pass};
        const query=`SELECT *
        FROM "PROJECT"."DELETED_STUDENT"`;
        //console.log(query);
        const data = await runQuery(query);
       res.send(data.rows);
        // TODO: Validate and handle login logic based on the result
        //res.send("Hello");

    } catch (error) {
        res.status(500).send("Error querying the database");
    }
});