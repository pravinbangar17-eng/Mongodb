from fastapi import FastAPI
from pydantic import BaseModel
import heapq

app = FastAPI()

class RouteRequest(BaseModel):
    start: str
    end: str

# Mock graph for Pune (nodes and edges with weights)
graph = {
    "A": {"B": 5, "C": 10},
    "B": {"A": 5, "D": 15},
    "C": {"A": 10, "D": 20},
    "D": {"B": 15, "C": 20}
}

def a_star(graph, start, goal):
    # Simplified Dijkstra/A* for demonstration
    queue = [(0, start, [])]
    visited = set()
    while queue:
        (cost, node, path) = heapq.heappop(queue)
        if node not in visited:
            visited.add(node)
            path = path + [node]
            if node == goal:
                return {"path": path, "cost": cost}
            if node in graph:
                for next_node, weight in graph[node].items():
                    if next_node not in visited:
                        heapq.heappush(queue, (cost + weight, next_node, path))
    return {"error": "Route not found"}

@app.post("/optimize-route")
def optimize_route(req: RouteRequest):
    print(f"Calculating route from {req.start} to {req.end}")
    result = a_star(graph, req.start, req.end)
    return result

@app.get("/")
def read_root():
    return {"status": "AI Pathfinding Service is running"}
