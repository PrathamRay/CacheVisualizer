LRU Cache Simulator

This project is a simple LRU (Least Recently Used) Cache implementation that demonstrates how caching works in real-world systems like operating systems, web browsers, and databases.

The LRU policy ensures that when the cache reaches its maximum capacity, the least recently accessed item is removed to make space for new data.

Features:

Implements LRU cache replacement policy

Stores key-value pairs with efficient O(1) access and update using Map and Logic of doubly linked list

Interactive UI showing cache state updates in real-time

Educational tool to understand caching strategies

Tech Stack:
Language: JavaScript (or C++/Java if you made multiple versions)

Frontend: HTML, CSS, TailwindCSS (for visualization, if included)

How it works:

First set the size of the Cache

When data is entered in put:

If present in the cache → marked as most recently used.

If not present → added to cache.

If the cache is full → the least recently used item is removed automatically.


When data is accessed from get:

Enter the node value, if the data is present it will write the cache hit and make the node appear on the top i.e recently used otherwise it will write cache miss