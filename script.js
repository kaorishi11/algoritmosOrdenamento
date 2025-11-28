// Função para ler os números digitados (com validação)
function pegarNumeros() {
    let input = document.getElementById("numeros").value;
    let valores = input.split(",").map(n => n.trim());
    
    // Verifica se todos são números válidos
    for (let v of valores) {
        if (v === "" || isNaN(Number(v))) {
            alert("Erro: Digite apenas números separados por vírgula!");
            return null; // impede execução
        }
    }

    return valores.map(n => Number(n));
}

// Função para mostrar resultado (QUE ESTAVA FALTANDO)
function mostrarResultado(texto) {
    document.getElementById("resultado").innerHTML = texto;
}

// Bubble Sort
function bubbleSort(arr) {
    let a = [...arr];
    for (let i = 0; i < a.length - 1; i++) {
        for (let j = 0; j < a.length - i - 1; j++) {
            if (a[j] > a[j + 1]) {
                [a[j], a[j + 1]] = [a[j + 1], a[j]];
            }
        }
    }
    return a;
}

// Insertion Sort
function insertionSort(arr) {
    let a = [...arr];
    for (let i = 1; i < a.length; i++) {
        let atual = a[i];
        let j = i - 1;

        while (j >= 0 && a[j] > atual) {
            a[j + 1] = a[j];
            j--;
        }
        a[j + 1] = atual;
    }
    return a;
}

// Selection Sort
function selectionSort(arr) {
    let a = [...arr];
    for (let i = 0; i < a.length; i++) {
        let menor = i;
        for (let j = i + 1; j < a.length; j++) {
            if (a[j] < a[menor]) {
                menor = j;
            }
        }
        [a[i], a[menor]] = [a[menor], a[i]];
    }
    return a;
}

// Merge Sort
function mergeSort(arr) {
    if (arr.length <= 1) return arr;

    const meio = Math.floor(arr.length / 2);
    const esquerda = mergeSort(arr.slice(0, meio));
    const direita = mergeSort(arr.slice(meio));

    return merge(esquerda, direita);
}

function merge(esq, dir) {
    let resultado = [];
    let i = 0, j = 0;

    while (i < esq.length && j < dir.length) {
        if (esq[i] < dir[j]) {
            resultado.push(esq[i]);
            i++;
        } else {
            resultado.push(dir[j]);
            j++;
        }
    }

    return resultado.concat(esq.slice(i)).concat(dir.slice(j));
}

// Eventos dos botões
document.getElementById("bubbleSortBtn").addEventListener("click", () => {
    let nums = pegarNumeros();
    if (nums !== null) {
        mostrarResultado("Bubble Sort: " + bubbleSort(nums).join(", "));
    }
});

document.getElementById("insertionSortBtn").addEventListener("click", () => {
    let nums = pegarNumeros();
    if (nums !== null) {
        mostrarResultado("Insertion Sort: " + insertionSort(nums).join(", "));
    }
});

document.getElementById("selectionSortBtn").addEventListener("click", () => {
    let nums = pegarNumeros();
    if (nums !== null) {
        mostrarResultado("Selection Sort: " + selectionSort(nums).join(", "));
    }
});

document.getElementById("mergeSortBtn").addEventListener("click", () => {
    let nums = pegarNumeros();
    if (nums !== null) {
        mostrarResultado("Merge Sort: " + mergeSort(nums).join(", "));
    }
});