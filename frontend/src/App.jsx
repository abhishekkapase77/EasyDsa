import React from 'react'
import Home from './Home/Home'
import { BrowserRouter as Router,Routes,Route } from 'react-router-dom'
import Inorder from './Algorithm/Inorder'
import Postorder from './Algorithm/Postorder'
import Preorder from './Algorithm/Preorder'
import BubbleSort from './Algorithm/BubbleSort'
import InsertionSort from './Algorithm/InsertionSort'
import SelectionSort from './Algorithm/SelectionSort'
import Array from './Algorithm/Array'
import LinearSearch from './Algorithm/LinearSearch'
import BinarySearch from './Algorithm/BinarySearch'
import Stack from './Algorithm/Stack'
import SimpleQueue from './Algorithm/SimpleQueue'
import CircularQueue from './Algorithm/CircularQueue'
import PriorityQueue from './Algorithm/PriorityQueue'
import AboutPage from './component/AboutPage'
import ContactPage from './component/ContactPage'

import LinkedlistSingly from './Algorithm/LinkedlistSingly'
import LinkedlistCircular from './Algorithm/LinkedlistCircular'
import LinkedlistDoubly from './Algorithm/LinkedlistDoubly'
import QuickSort from './Algorithm/QuickSort'
import MergeSort from './Algorithm/MergeSort'
import ExploreMore from './component/ExploreMore'


function App() {
  return (
   <>
   <Routes>
    <Route path="/" element={<Home/>}/> 
    <Route path="/inorder" element={<Inorder/>}/> 
    <Route path="/postorder" element={<Postorder/>}/> 
    <Route path="/preorder" element={<Preorder/>}/> 

    <Route path="/bubblesort" element={<BubbleSort/>}/> 
    <Route path="/insertionsort" element={<InsertionSort/>}/> 
    <Route path="/selectionsort" element={<SelectionSort/>}/> 
    <Route path="/quicksort" element={<QuickSort/>}/> 
    <Route path="/mergesort" element={<MergeSort/>}/> 

    <Route path="/array" element={<Array/>}/> 

    <Route path="/linearsearch" element={<LinearSearch/>}/> 
    <Route path="/binarysearch" element={<BinarySearch/>}/> 

    <Route path="/stack" element={<Stack/>}/> 

    <Route path="/simplequeue" element={<SimpleQueue/>}/> 
    <Route path="/circularqueue" element={<CircularQueue/>}/> 
    <Route path="/priorityqueue" element={<PriorityQueue/>}/> 
    <Route path="/about" element={<AboutPage/>}/> 
    <Route path="/contact" element={<ContactPage/>}/> 
    <Route path="/exploremore" element={<ExploreMore/>}/> 


    <Route path="/singly" element={<LinkedlistSingly/>}/> 
    <Route path="/circular" element={<LinkedlistCircular/>}/> 
    <Route path="/doubly" element={<LinkedlistDoubly/>}/> 
    

    


   </Routes>

   </>
  )
}

export default App
