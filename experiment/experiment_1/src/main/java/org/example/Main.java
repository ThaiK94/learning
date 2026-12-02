package org.example;

import java.util.ArrayList;
import java.util.List;

//TIP To <b>Run</b> code, press <shortcut actionId="Run"/> or
// click the <icon src="AllIcons.Actions.Execute"/> icon in the gutter.
public class Main {
    static void main() {
        //playing with wrapper classes
        System.out.println(Integer.toString(5)+"yoyoyo");
        System.out.println(Integer.parseInt("34"));
        Character c = '#';

        System.out.println(Character.isLetter(c));

        List<Integer> myArr = new ArrayList<>();
        myArr.add(3);

        System.out.println(myArr);
    }
}
