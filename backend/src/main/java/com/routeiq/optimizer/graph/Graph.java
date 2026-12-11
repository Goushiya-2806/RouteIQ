package com.routeiq.optimizer.graph;

import java.util.ArrayList;
import java.util.List;

/** Weighted graph stored as an adjacency list. Nodes are numbered 0..n-1. */
public final class Graph {

    private final int nodeCount;
    private final List<List<Edge>> adjacency;

    public Graph(int nodeCount) {
        if (nodeCount < 0) throw new IllegalArgumentException("nodeCount must be >= 0");
        this.nodeCount = nodeCount;
        this.adjacency = new ArrayList<>(nodeCount);
        for (int i = 0; i < nodeCount; i++) {
            adjacency.add(new ArrayList<>());
        }
    }

    public int nodeCount() {
        return nodeCount;
    }

    public void addEdge(int from, int to, double weight) {
        check(from);
        check(to);
        if (weight < 0) throw new IllegalArgumentException("negative weights are not supported");
        adjacency.get(from).add(new Edge(to, weight));
    }

    public void addUndirectedEdge(int a, int b, double weight) {
        addEdge(a, b, weight);
        addEdge(b, a, weight);
    }

    public List<Edge> neighbours(int node) {
        check(node);
        return adjacency.get(node);
    }

    private void check(int node) {
        if (node < 0 || node >= nodeCount) {
            throw new IllegalArgumentException("node out of range: " + node);
        }
    }
}
