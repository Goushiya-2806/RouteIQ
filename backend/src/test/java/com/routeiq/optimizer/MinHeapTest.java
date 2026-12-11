package com.routeiq.optimizer;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertThrows;
import static org.junit.jupiter.api.Assertions.assertTrue;

import com.routeiq.optimizer.graph.MinHeap;
import java.util.NoSuchElementException;
import org.junit.jupiter.api.Test;

class MinHeapTest {

    @Test
    void popsInIncreasingPriorityOrder() {
        MinHeap heap = new MinHeap(2);
        heap.push(10, 5.0);
        heap.push(11, 1.0);
        heap.push(12, 3.0);
        heap.push(13, 2.0);
        heap.push(14, 4.0);

        assertEquals(11, heap.pop());
        assertEquals(13, heap.pop());
        assertEquals(12, heap.pop());
        assertEquals(14, heap.pop());
        assertEquals(10, heap.pop());
        assertTrue(heap.isEmpty());
    }

    @Test
    void popOnEmptyThrows() {
        assertThrows(NoSuchElementException.class, () -> new MinHeap().pop());
    }
}
