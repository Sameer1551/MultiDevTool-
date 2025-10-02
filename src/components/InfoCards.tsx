import React from 'react';

const InfoCards: React.FC = () => {
  const cards = [
    {
      title: "What is JSON?",
      content: "JSON (JavaScript Object Notation) is a text-based format for storing and exchanging data. It's commonly used for web applications, APIs, and configuration files. JSON is human-readable, machine-parsable, compact, and compatible with many programming languages."
    },
    {
      title: "Where is JSON Used?",
      content: "APIs: Web applications send/receive data in JSON format.\nDatabases: NoSQL databases like MongoDB store data in JSON.\nConfiguration: Many applications use JSON for config files.\nData Exchange: JSON is used to share data between different programs."
    },
    {
      title: "JWT Token",
      content: "A JSON Web Token (JWT) is a secure way to share information between parties using JSON. JWTs are commonly used for authentication and authorization. They consist of three parts: a header (token type & signing algorithm), payload (claims about entities), and signature (verifies the integrity)."
    },
    {
      title: "Base64 Encode/Decode",
      content: "Base64 is a way to convert binary data into a text format that can be stored and transmitted over text-based protocols. It uses 6-bit characters grouped into 24-bit sequences and is designed to carry data stored in binary format across channels that only reliably support text content."
    },
    {
      title: "Unix Timestamp",
      content: "A Unix Timestamp is a numerical representation of a specific point in time, calculated as the number of seconds that have passed since January 1, 1970, at midnight UTC, also known as the \"Unix epoch\". It's a way to express time as a single integer value for computer systems."
    },
    {
      title: "Key Points about Unix Timestamps",
      content: "Origin: The concept originates from the Unix operating system.\nUnit of measurement: Seconds (traditionally) or milliseconds (in some modern contexts).\nStarting point: January 1, 1970, 00:00:00 UTC\nOther names: Epoch time, POSIX time."
    },
    {
      title: "MongoDB Query Samples",
      content: "db.collection.find({\"field\":\"value\"})\ndb.collection.remove({\"field\": \"value\"})\ndb.collection.update({\"field\":\"value\"},{\"$set\":{\"field\":\"new_value\"}})\ndb.collection.distinct(\"field\")\ndb.collection.aggregate([{\"$match\": {\"field\": \"value\"}}])"
    },
    {
      title: "MySQL Query Samples",
      content: "SELECT * FROM table WHERE field = 'value';\nUPDATE table SET status = 'new_value' WHERE id = 10;\nDELETE FROM table WHERE category = 'value';\nSELECT DISTINCT(category) FROM table;\nSELECT COUNT(*) FROM table;"
    },
  ];

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 p-6">
      {cards.map((card, index) => (
        <div key={index} className="bg-gradient-to-br from-slate-700 to-purple-800 rounded-lg shadow-md p-5 text-white transform transition-all duration-200 hover:scale-105 hover:shadow-lg">
          <h3 className="text-xl font-bold mb-3 border-b border-purple-400 pb-2">{card.title}</h3>
          <p className="text-gray-100 whitespace-pre-line text-sm">
            {card.content}
          </p>
        </div>
      ))}
    </div>
  );
};

export default InfoCards;