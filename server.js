const express=require('express');
const session=require('express-session');
const http=require('http');
const app=express();
const db=require('mysql2'); 
const path=require('path');
const bcrypt=require('bcrypt');
const { Console } = require('console');
const salt_fix=11;
const { Buffer } = require('buffer');

app.use(express.urlencoded({extended:true}));
app.use(express.json());

app.use((req, res, next) => {
    res.set('Cache-Control', 'no-cache, private, no-store, must-revalidate, max-stale=0, post-check, pre-check=0');
    next();
})

const conn=db.createConnection({
    host:'localhost',
    user:'root',
    password:'',
    database:'Carbone'
});

app.use(session({
    secret: 'secret_unique',
    resave: false,
    saveUninitialized: false,
    cookie: {maxAge: 1000 * 60 * 60 * 24 }
}));

app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));

app.use(express.static('Public')); 

app.get("/Carbone", (req, res)=>{
    console.log("Acceil Empreint Carbone")
    const fichier=path.join(__dirname, '/Public/Accueil.html');
    res.sendFile(fichier);
});


app.get("/inscription", (req, res)=>{
    const fichier=path.join(__dirname, '/Public/inscription.html');
    res.sendFile(fichier);
});


app.post("/inscription",async (req, res)=>{
    const {Nom, Email, Mot_de_passe}=req.body;
    const Nom1=Buffer.from(Nom).toString('utf-8');
    const Email1=Buffer.from(Email).toString('utf-8');
    const Mot_de_passe1=Buffer.from(Mot_de_passe).toString('utf-8');


    const sqlEmail=`SELECT * FROM Creations WHERE Email='${Email}'`;
    const sql=`INSERT INTO Creations (Nom, Email, Mot_de_passe) VALUES ('${Nom1}','${Email1}','${Mot_de_passe1}')`;
    conn.execute(sqlEmail,async (err, results)=>{

        if (results.length > 0){
            return res.redirect('/inscription?error=Email');
        };
        if (err){
            console.log("Erreur du requete");
        };
        conn.execute(sql, async (err, results)=>{
            if (err){
                console.log("Erreur du requete");
            }
            else{
                req.session.Email=Email;
                req.session.Nom=Nom1;
                console.log(Email,"est bien inscrit");
                res.redirect('/Inscription?success=Email');
                
            };
        });
    });
});

app.post("/Confirmation",async (req,res)=>{
    const Email1=req.session.Email;
    const Confirmation=req.body.Mot_de_passe_Confirmation;
    const Confirmation1=Buffer.from(Confirmation).toString('utf8');

    if (!Email1){
        res.redirect('/Insription');
    }
    const sql=`SELECT * FROM Creations WHERE Email='${Email1}'`;
    conn.execute(sql,(err, results)=>{
        if (err){
            console.log("erreur");
        }
        if (results.length === 0){
            return res.redirect('/inscription');
        }
        else{
            const Mot_de_passe=results[0].Mot_de_passe;
            req.session.identité=results[0].id;

            if (Mot_de_passe === Confirmation1){
                console.log(Email1,'est connécté');
                res.redirect('/Utilisateurs');
            }
            else{
                res.redirect('/inscription?error=Mot_de_passe');
            }
        };
    });
});

app.post("/Connexion",async (req,res)=>{
    const {Email, Mot_de_passe}=req.body;
    const Email1=Buffer.from(Email).toString('utf8');
    const Mot_de_passe1=Buffer.from(Mot_de_passe).toString('utf8');
    req.session.Email=Email1;
    const sql=`SELECT * FROM Creations WHERE Email='${Email1}'`;
    conn.execute(sql,async (err, results)=>{
        if (err){
            console.log("erreur");
        }
        else{
            if (results.length === 0){
                res.redirect('/inscription');
            }
            else{
                req.session.Nom=results[0].Nom;
                req.session.identité=results[0].id;
                req.session.Mot_de_passe=results[0].Mot_de_passe;
                const Mot_de_passe=results[0].Mot_de_passe;
                if (Mot_de_passe === Mot_de_passe1){
                    console.log(results[0].Email, 'est connécté');
                    res.redirect('/Utilisateurs');
                }
                else{
                    res.redirect('/Carbone?error=Mot_de_passe');
                }
            };
        };
    });
});

app.post("/Connexion0",(req,res)=>{
    const {Email, Mot_de_passe}=req.body;
    const Email1=Buffer.from(Email).toString('utf8');
    const Mot_de_passe1=Buffer.from(Mot_de_passe).toString('utf8');
    req.session.Email=Email1;
    if (!Email1 || !Mot_de_passe1){
        return res.redirect('/inscription');
    }
    const sql=`SELECT * FROM Creations WHERE Email='${Email1}'`;
    conn.execute(sql,[Email1],(err, results)=>{
        if (err){
            console.log("erreur");
        }
        else{
            if (results.length === 0){
                res.redirect('/inscription');
            }
            else{
                req.session.Nom=results[0].Nom;
                req.session.identité=results[0].id;
                req.session.Mot_de_passe=results[0].Mot_de_passe;
                const Mot_de_passe_B=results[0].Mot_de_passe;
                if (Mot_de_passe1 === Mot_de_passe_B){
                    console.log(results[0].Email,'est connécté');
                    res.redirect('/Utilisateurs');
                }
                else{
                    res.redirect('/inscription?error=Mot_de_passe');
                }
            };
        };
    });
});

app.get('/Utilisateurs', async (req, res) => {
    if  (!req.session.identité){
        return res.redirect('/Carbone');
        res.set('Refresh', '5');
    };
    const ID=req.session.identité;
  try {
    const sql=`SELECT * FROM Utilisateurs WHERE id_Creations='${ID}'`;
    const [rows] = await conn.promise().query(
      sql
    );

    res.render('Utilisateur', { Utilisateurs: rows, Creations: req.session});

  } catch (err) {
    console.error('Erreur lors de la requête SQL :', err);
    res.status(500).send('Erreur serveur : impossible de récupérer les utilisateurs');
  }
});

app.post("/Calcule", (req, res)=>{
    const ID=parseFloat(req.session.identité);
    const Logement=parseFloat(req.body.Logement); //destructuration
    const Alimentation=parseFloat(req.body.Alimentation);
    const Transport=parseFloat(req.body.Transport);
    const Achats=parseFloat(req.body.Achats);
    const housingFactor = 0.05; // par m2 par jour
    const transportFactor = 0.18; // par km (moyenne voiture/commun)
    const shoppingFactor = 0.12; // par euro dépensé
    const total = (Logement * housingFactor) + Alimentation + (Transport * transportFactor) + (Achats * shoppingFactor);
    
    const sql=`INSERT INTO Utilisateurs (id_Creations, Logement, Alimentation, Transport, Achat, Calcules) VALUES (${ID}, ${Logement}, ${Alimentation}, ${Transport}, ${Achats}, ${total})`;
    conn.execute(sql, (err, results, fields)=>{
        if (err){
            console.log("Erreur du requete", err);
        }
        else{
            res.redirect('/Utilisateurs')
        }
    });
});

app.get("/DeconnexionNon", (req, res)=>{
    res.redirect('/Utilisateurs')
});

app.get("/DeconnexionOui", (req, res)=>{
    Email=req.session.Email;
    console.log(Email, "est déconnecter")
    req.session.destroy((err)=>{
        if (err) {
            return console.log(err);
        }
        res.clearCookie('connect.sid');
        res.set('Cache-Control', 'no-cache, private, no-store, must-revalidate');
        res.redirect('/Carbone');
    });
});

const serveur=http.createServer(app);

serveur.listen(80,'0.0.0.0', ()=>{
    console.log("serveur sur le port 80")
});