const workshop = [
    { id: 1, title: "Скетчинг", category: "Творчество", places: 3, description: "Нарисуем городской пейзаж маркерами." },
    { id: 2, title: "Керамика", category: "Творчество", places: 0, description: "Сделаем небольшую чашку из глины." },
    { id: 3, title: "Робототехника", category: "Техника", places: 4, description: "Соберём робота, который объезжает препятствия." },
    { id: 4, title: "3D-печать", category: "Техника", places: 0, description: "Подготовим модель и посмотрим, как её печатает принтер." },
    { id: 5, title: "Леттеринг", category: "Творчество", places: 2, description: "Сделаем открытку с надписью от руки." }
]

const list = document.getElementById('list')
const showHint = document.getElementById('showHint');
const categoryList = document.getElementById('categoryList')

function CreateList() {
    categoryList.innerHTML = ""

    if (showHint.checked) {
        workshop.filter((ws) => {
            return ws.places > 0
        }).forEach((ws) => {
            const item = document.createElement('li')
            item.textContent = `${ws.id} · ${ws.title} · ${ws.category} · ${ws.places} · ${ws.description}`
            categoryList.append(item);
        }) 
        console.log(1)
    } else {
        workshop.forEach((ws) => {
            const item = document.createElement('li')
            item.textContent = `${ws.id} · ${ws.title} · ${ws.category} · ${ws.places} · ${ws.description}`
            categoryList.append(item);
        })
        console.log(2)
    }
}
CreateList()