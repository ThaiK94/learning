package org.example;


import java.util.LinkedList;
import java.util.List;

//TIP To <b>Run</b> code, press <shortcut actionId="Run"/> or
// click the <icon src="AllIcons.Actions.Execute"/> icon in the gutter.
public class Main {

    public static void main(String[] args) {
        List<Integer> newLinky = new LinkedList<>();

        Node head = new Node(1);
        head.next = new Node(2);
        head.next.next = new Node(3);

        for (Node n = head; n != null; n = n.next) {
            System.out.print(n.data + " ");   // should print: 3 2 1
        }


        Node newHead = reverse(head);
        for (Node n = newHead; n != null; n = n.next) {
            System.out.print(n.data + " ");   // should print: 3 2 1
        }
    }
    static class Node {
        int data;
        Node next;
        Node(int data) { this.data = data; }
    }

    static Node reverse(Node head) {
        // your code
        /*
        start:   prev=null, cur=1
         1 -> 2 -> 3 -> null

pass 1:  ahead = 2              (saved)
         1.next = null          (flip)
         prev = 1, cur = 2
         null <- 1      2 -> 3 -> null

pass 2:  ahead = 3
         2.next = 1
         prev = 2, cur = 3
         null <- 1 <- 2      3 -> null

pass 3:  ahead = null
         3.next = 2
         prev = 3, cur = null
         null <- 1 <- 2 <- 3

cur is null, loop ends. return prev (node 3)
        */
        Node cur = head;
        Node previous =null;

        while(cur!=null){
            Node ahead = cur.next;
            cur.next = previous;
            previous = cur;
            cur = ahead;

        }
        return previous;

    }



}

