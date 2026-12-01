package org.example;

//TIP To <b>Run</b> code, press <shortcut actionId="Run"/> or
// click the <icon src="AllIcons.Actions.Execute"/> icon in the gutter.
public class Main {
    static void main() {
        int nums[] = {5,7,8,9, 15, 24, 34, 46};
        int target = 7;

        int result = linearSearch(nums, target);
        System.out.println(result);

    }

    public static int linearSearch(int[] arr, int target) {
        for(int i = 0; i < arr.length - 1; i++){
            if(arr[i] == target){
                return i;
            }
        }
        return -1;
    }
}
