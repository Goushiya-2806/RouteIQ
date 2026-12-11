package com.routeiq.optimizer.graph;

import java.util.Arrays;
import java.util.NoSuchElementException;

/** Binary min-heap of (node, priority) pairs. Written by hand to show the data structure. */
public final class MinHeap {

    private int[] nodes;
    private double[] priorities;
    private int size;

    public MinHeap() {
        this(16);
    }

    public MinHeap(int initialCapacity) {
        int cap = Math.max(4, initialCapacity);
        nodes = new int[cap];
        priorities = new double[cap];
    }

    public boolean isEmpty() {
        return size == 0;
    }

    public int size() {
        return size;
    }

    public void push(int node, double priority) {
        if (size == nodes.length) {
            nodes = Arrays.copyOf(nodes, size * 2);
            priorities = Arrays.copyOf(priorities, size * 2);
        }
        nodes[size] = node;
        priorities[size] = priority;
        siftUp(size);
        size++;
    }

    public double peekPriority() {
        if (size == 0) throw new NoSuchElementException("heap is empty");
        return priorities[0];
    }

    /** Removes and returns the node with the smallest priority. */
    public int pop() {
        if (size == 0) throw new NoSuchElementException("heap is empty");
        int top = nodes[0];
        size--;
        if (size > 0) {
            nodes[0] = nodes[size];
            priorities[0] = priorities[size];
            siftDown(0);
        }
        return top;
    }

    private void siftUp(int i) {
        while (i > 0) {
            int parent = (i - 1) / 2;
            if (priorities[i] >= priorities[parent]) break;
            swap(i, parent);
            i = parent;
        }
    }

    private void siftDown(int i) {
        while (true) {
            int left = 2 * i + 1;
            int right = left + 1;
            int smallest = i;
            if (left < size && priorities[left] < priorities[smallest]) smallest = left;
            if (right < size && priorities[right] < priorities[smallest]) smallest = right;
            if (smallest == i) break;
            swap(i, smallest);
            i = smallest;
        }
    }

    private void swap(int a, int b) {
        int tn = nodes[a];
        nodes[a] = nodes[b];
        nodes[b] = tn;
        double tp = priorities[a];
        priorities[a] = priorities[b];
        priorities[b] = tp;
    }
}
