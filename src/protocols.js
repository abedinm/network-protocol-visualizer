// Lesson content for every protocol. `steps` entries are
// [label, explanation, direction]; direction is 'forward' (left to right),
// 'backward' (right to left), or 'client' / 'server' for work done on one
// device. Routing protocols (OSPF, EIGRP) draw a pulse instead and need no
// direction. Kept free of React so it can be unit-tested.

export const protocols = {
  tcp: {
    label: 'TCP Handshake',
    mode: 'client-server',
    nodes: ['Client', 'Server'],
    steps: [
      ['SYN', 'Client asks to start a TCP connection and sends its initial sequence number.', 'forward'],
      ['SYN-ACK', 'Server agrees and acknowledges the client sequence number.', 'backward'],
      ['ACK', 'Client acknowledges the server sequence number. The connection is established.', 'forward'],
    ],
    exam: 'TCP uses a three-way handshake: SYN, SYN-ACK, and ACK. This process synchronizes sequence numbers and confirms that both devices are ready for reliable communication before data transfer begins.',
    quiz: {
      question: 'Which message completes the TCP three-way handshake?',
      options: ['SYN', 'SYN-ACK', 'ACK', 'FIN'],
      answer: 2,
    },
  },
  dns: {
    label: 'DNS Lookup',
    mode: 'dns',
    nodes: ['Client', 'Resolver', 'DNS Server'],
    steps: [
      ['Query', 'Client asks the resolver for the IP address of a domain name.', 'forward'],
      ['Recursive search', 'Resolver checks cache or asks DNS hierarchy for the answer.', 'forward'],
      ['Response', 'Resolver returns the IP address to the client.', 'backward'],
      ['Connect', 'Client uses the IP address to reach the destination server.', 'forward'],
    ],
    exam: 'DNS translates human-readable domain names into IP addresses. A client asks a DNS resolver, the resolver finds or retrieves the matching record, and the IP address is returned so the client can connect.',
    quiz: {
      question: 'What is the main purpose of DNS?',
      options: ['Encrypt packets', 'Translate names to IP addresses', 'Assign MAC addresses', 'Choose OSPF routes'],
      answer: 1,
    },
  },
  http: {
    label: 'HTTP Request',
    mode: 'client-server',
    nodes: ['Browser', 'Web Server'],
    steps: [
      ['Request', 'Browser sends an HTTP request such as GET /index.html.', 'forward'],
      ['Process', 'Server finds the resource, runs app logic if needed, and prepares a response.', 'server'],
      ['Response', 'Server returns status code, headers, and body.', 'backward'],
      ['Render', 'Browser displays the content to the user.', 'client'],
    ],
    exam: 'HTTP is a request-response protocol. The client sends a request to a server, the server processes it, and then returns an HTTP response containing a status code, headers, and content.',
    quiz: {
      question: 'Which HTTP status code usually means success?',
      options: ['200', '404', '500', '301'],
      answer: 0,
    },
  },
  ospf: {
    label: 'OSPF',
    mode: 'routing',
    nodes: ['Router A', 'Router B', 'Router C'],
    steps: [
      ['Hello', 'Routers discover neighbors using Hello packets.'],
      ['Adjacency', 'Neighbors form an adjacency when settings match.'],
      ['LSA flood', 'Routers share link-state advertisements.'],
      ['SPF calculation', 'Each router runs Dijkstra SPF to choose shortest paths.'],
    ],
    exam: 'OSPF is a link-state routing protocol. Routers form neighbor adjacencies, flood link-state information, build the same topology database, and calculate shortest paths using SPF.',
    quiz: {
      question: 'Which algorithm is associated with OSPF path calculation?',
      options: ['Bellman-Ford', 'Dijkstra SPF', 'CSMA/CD', 'DHCP DORA'],
      answer: 1,
    },
  },
  eigrp: {
    label: 'EIGRP',
    mode: 'routing',
    nodes: ['Router A', 'Router B', 'Router C'],
    steps: [
      ['Hello', 'EIGRP routers discover neighbors.'],
      ['Update', 'Routers exchange route information when needed.'],
      ['DUAL', 'DUAL selects successor and feasible successor routes.'],
      ['Install route', 'Best loop-free route is placed in the routing table.'],
    ],
    exam: 'EIGRP is an advanced distance-vector routing protocol. It uses neighbor relationships and the DUAL algorithm to find efficient loop-free routes and backup feasible successors.',
    quiz: {
      question: 'What algorithm does EIGRP use?',
      options: ['DUAL', 'SPF', 'DORA', 'ARP cache'],
      answer: 0,
    },
  },
  arp: {
    label: 'ARP',
    mode: 'client-server',
    nodes: ['Host A', 'Host B'],
    steps: [
      ['ARP request', 'Host A broadcasts: Who has this IP address?', 'forward'],
      ['ARP reply', 'Host B replies with its MAC address.', 'backward'],
      ['Cache', 'Host A stores the IP-to-MAC mapping in its ARP cache.', 'client'],
      ['Frame sent', 'Host A sends the Ethernet frame to Host B MAC address.', 'forward'],
    ],
    exam: 'ARP maps an IPv4 address to a MAC address on a local network. A host broadcasts an ARP request, the owner of the IP replies with its MAC address, and the sender caches the mapping.',
    quiz: {
      question: 'ARP resolves an IP address into what?',
      options: ['Port number', 'MAC address', 'DNS name', 'Subnet mask'],
      answer: 1,
    },
  },
  dhcp: {
    label: 'DHCP',
    mode: 'client-server',
    nodes: ['Client', 'DHCP Server'],
    steps: [
      ['Discover', 'Client broadcasts to find a DHCP server.', 'forward'],
      ['Offer', 'Server offers an available IP configuration.', 'backward'],
      ['Request', 'Client requests the offered address.', 'forward'],
      ['Acknowledge', 'Server confirms the lease and network settings.', 'backward'],
    ],
    exam: 'DHCP automatically assigns IP configuration to clients. The process is remembered as DORA: Discover, Offer, Request, Acknowledge.',
    quiz: {
      question: 'What does DORA stand for in DHCP?',
      options: ['Data, Open, Route, Ack', 'Discover, Offer, Request, Acknowledge', 'Domain, Option, Relay, Address', 'Discover, OSPF, Reply, ARP'],
      answer: 1,
    },
  },
}
