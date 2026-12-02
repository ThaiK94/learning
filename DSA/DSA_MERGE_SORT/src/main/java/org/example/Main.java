package org.example;

import java.util.Arrays;

//TIP To <b>Run</b> code, press <shortcut actionId="Run"/> or
// click the <icon src="AllIcons.Actions.Execute"/> icon in the gutter.
public class Main {
    static void main() {
        int[] arr = {11 ,17, 3, 75, 4, 2, 9, 13, 44, 36, 8, 1};

        int[] mergeResult = mergeSort(Arrays.copyOf(arr, arr.length));

        for(int num: mergeResult){
            System.out.print(num+ " ");
        }

    }

    private static int[] mergeSort(int[] arr) {
        int length = arr.length;

        if(length <= 1)return arr;

        int mid = length/2;

        int[] leftArr = new int[mid];
        int[] rightArr = new int[length-mid];

        int i = 0;  //left arr
        int j = 0; //right arr

        for(; i<length;i++){
            if(i<mid){
                leftArr[i]=arr[i];
            }
            else{
                rightArr[j]=arr[i];
                j++;
            }
        }

        mergeSort(leftArr);
        mergeSort(rightArr);

        merge(leftArr, rightArr, arr);
        return arr;
    }

    private static int[] merge(int[] left, int[] right, int[] arr){

        int leftSize = left.length;
        int rightSize = right.length;
        int i = 0; //left arr
        int j = 0; //right arr
        int k = 0; // arr


        while(i < leftSize && j <rightSize){
            if(left[i]<right[j]){
                arr[k] = left[i];
                k++;
                i++;
            }
            else{
                arr[k]= right[j];
                k++;
                j++;
            }
        }

        while(i<leftSize){
            arr[k] = left[i];
            i++;
            k++;
        }

        while(j<rightSize){
            arr[k]=right[j];
            j++;
            k++;
        }
        return arr;
    }
}
