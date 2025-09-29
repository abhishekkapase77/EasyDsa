//Generic Algorithm
import React, { useState } from "react";
import Navbar from "../component/Navbar";
import Footer from "../component/Footer";
// Individual component to display chromosome and fitness
const GAIndividual = ({ chromosome, fitness, best }) => {
  let bg = best ? "bg-green-500 text-white" : "bg-gray-200";
  return (
    <div className={`flex flex-col items-center m-2 p-2 rounded border ${bg}`}>
      <div className="font-mono">{chromosome.join("")}</div>
      <div className="text-sm">Fitness: {fitness}</div>
    </div>
  );
};

export default function GeneticAlgorithmVisualizer() {
  const [populationSize, setPopulationSize] = useState(6);
  const [chromLength, setChromLength] = useState(5);
  const [generations, setGenerations] = useState(5);
  const [target, setTarget] = useState(31); // e.g., maximize decimal value
  const [population, setPopulation] = useState([]);
  const [log, setLog] = useState([]);
  const [running, setRunning] = useState(false);
  const [activeTab, setActiveTab] = useState("c");

  const randomChromosome = () =>
    Array.from({ length: chromLength }, () => Math.round(Math.random()));

  const fitness = (chrom) => {
    return chrom.reduce((acc, bit, i) => acc + bit * 2 ** (chrom.length - i - 1), 0);
  };

  const initializePopulation = () => {
    let pop = Array.from({ length: populationSize }, () => randomChromosome());
    setPopulation(pop.map(ch => ({ chromosome: ch, fitness: fitness(ch) })));
    setLog(["Population initialized"]);
  };

  const runGA = async () => {
    setRunning(true);
    let pop = population.map(ch => ({ ...ch }));

    for (let gen = 1; gen <= generations; gen++) {
      // Selection: top 50% by fitness
      pop.sort((a, b) => b.fitness - a.fitness);
      let best = pop[0];
      setPopulation([...pop]);
      setLog(prev => [...prev, `Generation ${gen}: Best fitness=${best.fitness}`]);
      await new Promise(res => setTimeout(res, 800));

      // Crossover: pair top individuals
      let offspring = [];
      for (let i = 0; i < Math.floor(pop.length / 2); i++) {
        let parent1 = pop[i].chromosome;
        let parent2 = pop[i + 1].chromosome;
        let point = Math.floor(Math.random() * chromLength);
        let child1 = parent1.slice(0, point).concat(parent2.slice(point));
        let child2 = parent2.slice(0, point).concat(parent1.slice(point));
        offspring.push({ chromosome: child1, fitness: fitness(child1) });
        offspring.push({ chromosome: child2, fitness: fitness(child2) });
      }

      // Mutation: flip 1 bit randomly
      offspring = offspring.map(ind => {
        let mutated = [...ind.chromosome];
        let idx = Math.floor(Math.random() * chromLength);
        mutated[idx] = mutated[idx] === 0 ? 1 : 0;
        return { chromosome: mutated, fitness: fitness(mutated) };
      });

      pop = offspring;
      setPopulation([...pop]);
      await new Promise(res => setTimeout(res, 800));
    }

    setRunning(false);
  };

  const codeSnippets = {
    c: `#include <stdio.h>
#include <stdlib.h>
#include <time.h>

#define POP_SIZE 6
#define CHROM_LEN 5
#define GENERATIONS 5

typedef struct {
    int chrom[CHROM_LEN];
    int fitness;
} Individual;

int calcFitness(int chrom[]) {
    int val = 0;
    for(int i=0;i<CHROM_LEN;i++)
        val += chrom[i] << (CHROM_LEN-i-1);
    return val;
}

void randomChrom(int chrom[]) {
    for(int i=0;i<CHROM_LEN;i++)
        chrom[i] = rand()%2;
}

int main() {
    srand(time(NULL));
    Individual pop[POP_SIZE];

    // Initialize population
    for(int i=0;i<POP_SIZE;i++){
        randomChrom(pop[i].chrom);
        pop[i].fitness = calcFitness(pop[i].chrom);
    }

    for(int gen=1;gen<=GENERATIONS;gen++){
        printf("Generation %d\n", gen);
        // Sort by fitness (simple bubble sort)
        for(int i=0;i<POP_SIZE-1;i++){
            for(int j=0;j<POP_SIZE-i-1;j++){
                if(pop[j].fitness < pop[j+1].fitness){
                    Individual tmp = pop[j];
                    pop[j] = pop[j+1];
                    pop[j+1] = tmp;
                }
            }
        }
        printf("Best fitness: %d\n", pop[0].fitness);

        // Crossover (pair top individuals)
        Individual newPop[POP_SIZE];
        for(int i=0;i<POP_SIZE/2;i++){
            int point = rand()%CHROM_LEN;
            for(int j=0;j<point;j++){
                newPop[i*2].chrom[j] = pop[i].chrom[j];
                newPop[i*2+1].chrom[j] = pop[i+1].chrom[j];
            }
            for(int j=point;j<CHROM_LEN;j++){
                newPop[i*2].chrom[j] = pop[i+1].chrom[j];
                newPop[i*2+1].chrom[j] = pop[i].chrom[j];
`,
    cpp: `#include <bits/stdc++.h>
using namespace std;

struct Individual {
    vector<int> chrom;
    int fitness;
};

int calcFitness(vector<int> &chrom) {
    int val = 0;
    for(int i=0;i<chrom.size();i++)
        val += chrom[i] << (chrom.size()-i-1);
    return val;
}

vector<int> randomChrom(int len){
    vector<int> chrom(len);
    for(int i=0;i<len;i++) chrom[i]=rand()%2;
    return chrom;
}

int main(){
    srand(time(0));
    int POP_SIZE=6, CHROM_LEN=5, GENERATIONS=5;
    vector<Individual> pop(POP_SIZE);

    // Initialize population
    for(auto &ind: pop){
        ind.chrom = randomChrom(CHROM_LEN);
        ind.fitness = calcFitness(ind.chrom);
    }

    for(int gen=1;gen<=GENERATIONS;gen++){
        cout << "Generation " << gen << endl;
        // Sort by fitness
        sort(pop.begin(), pop.end(), [](Individual &a, Individual &b){return a.fitness>b.fitness;});
        cout << "Best fitness: " << pop[0].fitness << endl;

        // Crossover
        vector<Individual> newPop;
        for(int i=0;i<POP_SIZE/2;i++){
            int point = rand()%CHROM_LEN;
            Individual child1, child2;
            child1.chrom = vector<int>(CHROM_LEN);
            child2.chrom = vector<int>(CHROM_LEN);
            for(int j=0;j<point;j++){
                child1.chrom[j]=pop[i].chrom[j];
                child2.chrom[j]=pop[i+1].chrom[j];
            }
            for(int j=point;j<CHROM_LEN;j++){
                child1.chrom[j]=pop[i+1].chrom[j];
                child2.chrom[j]=pop[i].chrom[j];
            }
            child1.fitness=calcFitness(child1.chrom);
            child2.fitness=calcFitness(child2.chrom);
            newPop.push_back(child1);
            newPop.push_back(child2);
        }
        pop=newPop;

        // Mutation
        for(auto &ind: pop){
            int idx = rand()%CHROM_LEN;
            ind.chrom[idx] = 1-ind.chrom[idx];
            ind.fitness = calcFitness(ind.chrom);
        }
    }
}
`,
    java: `import java.util.*;

class Individual {
    int[] chrom;
    int fitness;
    Individual(int len){
        chrom = new int[len];
        fitness=0;
    }
}

public class GeneticAlgorithm {
    public static int calcFitness(int[] chrom){
        int val=0;
        for(int i=0;i<chrom.length;i++)
            val += chrom[i] << (chrom.length-i-1);
        return val;
    }

    public static int[] randomChrom(int len){
        int[] chrom = new int[len];
        Random r = new Random();
        for(int i=0;i<len;i++) chrom[i] = r.nextInt(2);
        return chrom;
    }

    public static void main(String[] args){
        int POP_SIZE=6, CHROM_LEN=5, GENERATIONS=5;
        Random r = new Random();
        Individual[] pop = new Individual[POP_SIZE];

        // Initialize population
        for(int i=0;i<POP_SIZE;i++){
            pop[i] = new Individual(CHROM_LEN);
            pop[i].chrom = randomChrom(CHROM_LEN);
            pop[i].fitness = calcFitness(pop[i].chrom);
        }

        for(int gen=1;gen<=GENERATIONS;gen++){
            Arrays.sort(pop, (a,b)->b.fitness - a.fitness);
            System.out.println("Generation " + gen + " Best fitness: " + pop[0].fitness);

            // Crossover
            Individual[] newPop = new Individual[POP_SIZE];
            for(int i=0;i<POP_SIZE/2;i++){
                int point = r.nextInt(CHROM_LEN);
                Individual child1 = new Individual(CHROM_LEN);
                Individual child2 = new Individual(CHROM_LEN);
                for(int j=0;j<point;j++){
                    child1.chrom[j]=pop[i].chrom[j];
                    child2.chrom[j]=pop[i+1].chrom[j];
                }
                for(int j=point;j<CHROM_LEN;j++){
                    child1.chrom[j]=pop[i+1].chrom[j];
                    child2.chrom[j]=pop[i].chrom[j];
                }
                child1.fitness = calcFitness(child1.chrom);
                child2.fitness = calcFitness(child2.chrom);
                newPop[i*2] = child1;
                newPop[i*2+1] = child2;
            }
            pop = newPop;

            // Mutation
            for(Individual ind: pop){
                int idx = r.nextInt(CHROM_LEN);
                ind.chrom[idx] = 1-ind.chrom[idx];
                ind.fitness = calcFitness(ind.chrom);
            }
        }
    }
}
`,
    python: `import random

POP_SIZE = 6
CHROM_LEN = 5
GENERATIONS = 5

def fitness(chrom):
    return sum(bit<<(CHROM_LEN-i-1) for i,bit in enumerate(chrom))

def random_chrom():
    return [random.randint(0,1) for _ in range(CHROM_LEN)]

# Initialize population
pop = [{'chrom': random_chrom(), 'fitness': 0} for _ in range(POP_SIZE)]
for ind in pop:
    ind['fitness'] = fitness(ind['chrom'])

for gen in range(1, GENERATIONS+1):
    pop.sort(key=lambda x:x['fitness'], reverse=True)
    print(f"Generation {gen} Best fitness: {pop[0]['fitness']}")

    # Crossover
    newPop = []
    for i in range(POP_SIZE//2):
        parent1 = pop[i]['chrom']
        parent2 = pop[i+1]['chrom']
        point = random.randint(0, CHROM_LEN-1)
        child1 = parent1[:point]+parent2[point:]
        child2 = parent2[:point]+parent1[point:]
        newPop.append({'chrom': child1, 'fitness': fitness(child1)})
        newPop.append({'chrom': child2, 'fitness': fitness(child2)})
    pop = newPop

    # Mutation
    for ind in pop:
        idx = random.randint(0, CHROM_LEN-1)
        ind['chrom'][idx] = 1 - ind['chrom'][idx]
        ind['fitness'] = fitness(ind['chrom'])
`
  };

  return (
    <>
    <Navbar/>
    <div className="p-6 max-w-6xl mx-auto space-y-8">
      {/* Theory */}
      <div className="shadow-md border rounded p-6 space-y-4">
        <h1 className="text-3xl font-bold">Genetic Algorithm</h1>
        <p className="text-lg">
          Genetic Algorithm (GA) is a search heuristic inspired by natural evolution. 
          It evolves a population of individuals using selection, crossover, and mutation 
          to optimize a solution (maximize fitness).
        </p>
      </div>

      {/* User Input */}
      <div className="shadow-md border rounded p-6 space-y-4">
        <h2 className="text-2xl font-semibold">Settings</h2>
        <div className="flex space-x-4">
          <div>
            <label>Population Size:</label>
            <input type="number" className="border rounded p-1 w-20" value={populationSize} onChange={e => setPopulationSize(Number(e.target.value))}/>
          </div>
          <div>
            <label>Chromosome Length:</label>
            <input type="number" className="border rounded p-1 w-20" value={chromLength} onChange={e => setChromLength(Number(e.target.value))}/>
          </div>
          <div>
            <label>Generations:</label>
            <input type="number" className="border rounded p-1 w-20" value={generations} onChange={e => setGenerations(Number(e.target.value))}/>
          </div>
        </div>
        <button onClick={initializePopulation} className="px-4 py-2 bg-green-500 text-white rounded">Initialize Population</button>
      </div>

      {/* Visualization */}
      <div className="shadow-md border rounded p-6 space-y-4">
        <h2 className="text-2xl font-semibold">Population Visualization</h2>
        <button disabled={running} onClick={runGA} className="px-4 py-2 bg-blue-500 text-white rounded disabled:opacity-50">
          Run GA
        </button>
        <div className="flex flex-wrap mt-4 justify-center">
          {population.map((ind,i) => (
            <GAIndividual key={i} chromosome={ind.chromosome} fitness={ind.fitness} best={i===0}/>
          ))}
        </div>

        {/* Step Log */}
        <div className="p-3 border rounded bg-green-50 mt-4">
          <h3 className="font-semibold">Step Log</h3>
          <ul className="list-disc list-inside space-y-1">
            {log.map((entry,i) => <li key={i}>{entry}</li>)}
          </ul>
        </div>
      </div>

      {/* Code Tabs */}
      <div className="shadow-md border rounded p-6">
        <h2 className="text-2xl font-semibold mb-4">Code in Different Languages</h2>
        <div className="flex space-x-2 mb-4">
          {["c","cpp","java","python"].map(lang => (
            <button key={lang} onClick={()=>setActiveTab(lang)}
              className={`px-4 py-2 rounded ${activeTab===lang?"bg-blue-500 text-white":"bg-gray-200 text-black"}`}>
              {lang.toUpperCase()}
            </button>
          ))}
        </div>
        <pre className="bg-black text-green-400 p-4 rounded overflow-auto text-sm">
          {codeSnippets[activeTab]}
        </pre>
      </div>
    </div>
    <Footer/>
    </>
  );
}
