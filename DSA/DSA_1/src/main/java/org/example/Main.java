package org.example;

//TIP To <b>Run</b> code, press <shortcut actionId="Run"/> or
// click the <icon src="AllIcons.Actions.Execute"/> icon in the gutter.
public class Main {
    static void main() {
        int nums[] = {5,7,8,9, 15, 24, 34, 46};
        int target = 34;

        int result = binarySearch(nums, target);

        if(result == -1){
            System.out.println("Element not found!");
        }
        else{
            System.out.println("Element found at index: " + result);
        }


    }

    public static int linearSearch(int[] arr, int target) {
        for(int i = 0; i < arr.length - 1; i++){
            if(arr[i] == target){
                return i;
            }
        }
        return -1;
    }

    public static int binarySearch(int[] arr, int target){
        int start = 0;
        int end = arr.length-1;


        while(start <= end){
            int mid = start + ((end-start)/2);
            if(target == arr[mid]){
                return mid;
            }
            else if(target>arr[mid]){
                start = mid+1;
            }
            else{
                end = mid-1;
            }

        }
        return -1;
    }
}
