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

import Encryptor from './Algorithm/Encryptor'
import DijkstraVisualizer from './Algorithm/DijkstraVisualizer'
import BFSVisualizer from './Algorithm/BFSVisualizer'
import DFSVisualizer from './Algorithm/DFSVisualizer'
import Floyd_Warshall_Visualizer from './Algorithm/Floyd_Warshall_Visualizer'
import Astar from './Algorithm/A_Star'
import GreedyAlgorithm from "./Algorithm/GreedyAlgorithm"
import BellmanFord from "./Algorithm/BellmanFord"
import HillClimbing from "./Algorithm/HillClimbing"
import MonteCarloTreeSearch from "./Algorithm/MonteCarloTreeSearch"
import GeneticAlgorithm from "./Algorithm/GeneticAlgorithm"
import SupportVectorMachine from "./Algorithm/SupportVectorMachine"
import Polynomials from "./Algorithm/Polynomials"
import Kmeans from "./Algorithm/Kmeans"
import Knn from "./Algorithm/Knn"
import RandomForest from "./Algorithm/RandomForest"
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

    <Route path="/encryptor" element={<Encryptor/>}/>
    <Route path="/dijkstraVisualizer" element={<DijkstraVisualizer/>}/>

    <Route path="/bFSVisualizer" element={<BFSVisualizer/>}/>
    <Route path="/dFSVisualizer" element={<DFSVisualizer/>}/>
    <Route path="/floyd_Warshall_Visualizer" element={<Floyd_Warshall_Visualizer/>}/>
    <Route path="/astar" element={<Astar/>}/>
    <Route path="/greedyAlgorithm" element={<GreedyAlgorithm/>}/>
    <Route path="/bellmanFord" element={<BellmanFord/>}/>
    <Route path="/hillclimbing" element={<HillClimbing/>}/>
    <Route path="/monteCarloTreeSearch" element={<MonteCarloTreeSearch/>}/>
    <Route path="/geneticAlgorithm" element={<GeneticAlgorithm/>}/>
    <Route path="/supportVectorMachine" element={<SupportVectorMachine/>}/>
    <Route path="/polynomials" element={<Polynomials/>}/>
    <Route path="/kmeans" element={<Kmeans/>}/>
    <Route path="/knn" element={<Knn/>}/>
    <Route path="/randomForest" element={<RandomForest/>}/>
    

   </Routes>

   </>
  )
}

export default App
