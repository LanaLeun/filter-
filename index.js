const workshop = [
    { id: 1, title: "Скетчинг", category: "Творчество", places: 3, description: "Нарисуем городской пейзаж маркерами." },
    { id: 2, title: "Керамика", category: "Творчество", places: 0, description: "Сделаем небольшую чашку из глины." },
    { id: 3, title: "Робототехника", category: "Техника", places: 4, description: "Соберём робота, который объезжает препятствия." },
    { id: 4, title: "3D-печать", category: "Техника", places: 0, description: "Подготовим модель и посмотрим, как её печатает принтер." },
    { id: 5, title: "Леттеринг", category: "Творчество", places: 2, description: "Сделаем открытку с надписью от руки." }
]

const list = document.getElementById('list')
const showHint = document.getElementById('showHint');
const showHiiint = document.getElementById('showHiiint');
const categoryList = document.getElementById('categoryList')
const categoryListMassege = document.getElementById('categoryListMassege')
const namelist = document.getElementById('namelist')



function CreateList() {
    categoryList.innerHTML = ""
    const listValue = list.value

    workshop.filter((ws,index) => {
        if (listValue === "Творчество") {
            return ws.category === "Творчество"
        } else if (listValue === "Техника") {
            return ws.category === "Техника"
        } else {
            return ws
        }
    }).filter((ws,index) => {
        if (showHint.checked) {
            return ws.places > 0
        } else {
            return ws
        }
    }).map((ws,index) => {
        if (showHiiint.checked) {
            return ws.title
        } else {
            return ws
        }
    }).forEach((ws,index) => {
        const item = document.createElement('li')
        item.textContent = `${ws.id} · ${ws.title} · ${ws.category} · ${ws.places} · ${ws.description}`
        const Button = document.createElement('button')
        Button.textContent = "Подробнее"
        Button.addEventListener('click', () => {
            workshop.find((works) => {
                return works.id === ws.id
            })
            categoryListMassege.textContent = ws.title + ": " + ws.description
        })
        item.append(Button)
        categoryList.append(item)
    })
}
CreateList()
list.addEventListener('change', CreateList)
showHint.addEventListener('change', CreateList)
showHiiint.addEventListener('change', CreateList)