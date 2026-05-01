




const http = require("http");
const fs = require("fs");
const os = require("os");

const PORT=3000

if (!fs.existsSync("visitors.log")){
    fs.writeFileSync("visitors.log", "")
}

const server=http.createServer((req, res)=>{
     if (req.method === "GET" && req.url === "/updateUser") {

        const data = `Visitor: ${new Date().toISOString()}\n`;

        fs.appendFile("visitors.log", data, (err) => {
            if (err) {
                res.end("Error");
            } else {
                res.end("User Updated");
            }
        });
    }
    else if(req.method==="GET" && req.url === "/saveLog"){
        fs.readFile('visitors.log', "utf8", (err, data)=>{
            if (err) {
                res.end("Error");
            } else {
                res.end(data);
            }
        })
    }

    else if(req.method === "POST"&& req.url === "/backup"){
        fs.readFile("visitors.log", "utf8")

        fs.writeFileSync("backup.log", data)
        res.end("Backup Created");
    }
    else if(req.method==="GET" && req.url === "/clearLog"){
        fs.writeFileSync("visitors.log", "")
        res.end("log cleared")
    }
    else if(req.method==="GET" && req.url==="/serverinfo"){
        const info={
            hostname:os.hostname(),
            platform:os.platform()

        }
        res.end(JSON.stringify(info))
    }
     else {

        res.end("Route Not Found");
    }

})
server.listen(3000);