"use client";
import mqtt from "mqtt";

const client = mqtt.connect(
  "wss://caeb93ef8a3c41439bd94aca57c56cdb.s1.eu.cloud:8884/mqtt",
  {
    username: "Tycan",
    password: "Tyjo@2026",
  },
);

export default client;
