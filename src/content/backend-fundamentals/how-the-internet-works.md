---
title: "How the Internet Works"
slug: "backend-fundamentals/how-the-internet-works"
category: "Backend Fundamentals"
description: "Follow what actually happens between typing a URL or calling an API and receiving data back—covering DNS, IP addresses, TCP, TLS, and packet routing."
difficulty: "beginner"
prerequisites:
  - "Client-Server Architecture"
relatedTopics:
  - "backend-fundamentals/http-protocol"
  - "backend-fundamentals/client-server"
previousTopic: "backend-fundamentals/client-server"
nextTopic: "backend-fundamentals/http-protocol"
---

## From URL to Server Response

Every time a browser or Node.js script calls `https://api.example.com/users`, several network layers cooperate in milliseconds before a single line of your Express route handler runs.

```text
1. DNS Lookup         api.example.com  --->  93.184.216.34
2. TCP Handshake      SYN -> SYN-ACK -> ACK  (Reliable byte stream)
3. TLS Handshake      Verify certificate & negotiate encryption keys
4. HTTP Request       GET /users HTTP/1.1  --->  Backend Server
5. HTTP Response      200 OK + JSON body   <---  Backend Server
```

## IP Addresses and Domain Names (DNS)

Computers on the internet locate each other using **IP addresses**:

- **IPv4**: Four numbers separated by dots, such as `93.184.216.34` or local loopback `127.0.0.1`.
- **IPv6**: Modern 128-bit addresses written in hexadecimal, such as `2606:2800:220:1:248:1893:25c8:1946` or `::1` for localhost.

Because humans remember names better than IP addresses, the internet uses **DNS (Domain Name System)** as a distributed directory:

1. Your operating system checks its local cache to see if it already knows the IP for `api.example.com`.
2. If not cached, it queries a **DNS resolver** (typically provided by your ISP, Cloudflare `1.1.1.1`, or Google `8.8.8.8`).
3. The resolver walks the DNS hierarchy (Root servers -> `.com` TLD servers -> `example.com` authoritative nameserver) and returns the matching IP address along with a **TTL (Time to Live)** cache duration.

You can inspect DNS resolution directly from the terminal:

```bash
dig +short example.com
```

## Packets and Routing

Data sent over the internet is never transmitted as one giant file. Instead, it is broken into small chunks called **packets**. Each packet carries:

- Source IP address and port
- Destination IP address and port
- Sequence metadata so packets can be reassembled in order
- A slice of the payload data

Routers along the internet forward each packet hop-by-hop toward the destination IP, even if individual packets take slightly different physical paths across fiber cables and undersea links.

## TCP and TLS Handshakes

Before HTTP messages can travel reliably and privately, two transport/security setups occur:

### TCP (Transmission Control Protocol)

**TCP** guarantees that packets arrive intact, without duplicates, and in the exact order they were sent. Before sending application data, the client and server perform a **three-way handshake** (`SYN` -> `SYN-ACK` -> `ACK`) to establish a reliable connection. If a packet drops on the network, TCP automatically detects and retransmits it.

### TLS (Transport Layer Security)

When using `https://`, a **TLS handshake** runs immediately after TCP connects. During this step:

- The server presents its digital **TLS certificate** (signed by a trusted Certificate Authority) proving it truly controls `api.example.com`.
- The client and server agree on symmetric **encryption keys** so no router, Wi-Fi hotspot, or ISP in the middle can read or tamper with the traffic.

> [!TIP]
> Modern HTTP/3 (built on QUIC over UDP instead of TCP) combines transport and TLS setup into fewer round-trips to reduce latency on mobile networks. As a backend developer, your application logic remains the same regardless of whether the edge proxy speaks HTTP/1.1, HTTP/2, or HTTP/3.

## Inspecting the Full Connection with `curl`

Running `curl -v` lets you watch DNS resolution, TCP connection, TLS negotiation, and HTTP exchange in real time:

```bash
curl -v https://example.com
```

> [!NOTE]
> In production, a **reverse proxy** (such as Nginx, Cloudflare, or an AWS Load Balancer) typically handles HTTPS/TLS termination at the edge and forwards plain HTTP traffic over a private internal network to your Node.js process on a port like `3000`.

## Common Mistakes

- **Confusing `localhost` with public internet access**: `localhost` (`127.0.0.1`) only reaches processes on the same machine. Binding a server only to `127.0.0.1` inside a Docker container prevents external traffic from reaching it unless it binds to `0.0.0.0`.
- **Ignoring DNS TTL during migrations**: Lowering DNS TTL values *before* moving a backend to a new server IP prevents clients from caching the old IP for hours.

## Summary

To reach your backend API, a client resolves a domain name via DNS into an IP address, establishes a reliable TCP connection, secures it with a TLS handshake for HTTPS, and exchanges packets carrying HTTP requests and responses.
