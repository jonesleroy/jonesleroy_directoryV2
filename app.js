import express from "express";
const app = express();
export default app;
app.use(express.json());

import employeesRoutes from "#API/employeesRouter";

app.route("/").get((req, res) => {
  res.send("Hello employees!");
});
app.use("/employees", employeesRoutes);

app.use((err, req, res, next) => {
  res.status(500).send("error", err);
});
