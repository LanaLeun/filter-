const workshop = [
    { id: 1, title: "Скетчинг", category: "Творчество", places: 3, description: "Нарисуем городской пейзаж маркерами." },
    { id: 2, title: "Керамика", category: "Творчество", places: 0, description: "Сделаем небольшую чашку из глины." },
    { id: 3, title: "Робототехника", category: "Техника", places: 4, description: "Соберём робота, который объезжает препятствия." },
    { id: 4, title: "3D-печать", category: "Техника", places: 0, description: "Подготовим модель и посмотрим, как её печатает принтер." },
    { id: 5, title: "Леттеринг", category: "Творчество", places: 2, description: "Сделаем открытку с надписью от руки." }
]

const list = document.getElementById('list')
const showHint = document.getElementById('showHint')
const showTitles = document.getElementById('showTitles')
const categoryList = document.getElementById('categoryList')
const categoryListMassege = document.getElementById('categoryListMassege')
const namelist = document.getElementById('namelist')

// Отбор событий: возвращает массив, ничего не рисует
function getFiltered() {
    const listValue = list.value
    return workshop.filter((ws) => {
        if (listValue === "Творчество") {
            return ws.category === "Творчество"
        } else if (listValue === "Техника") {
            return ws.category === "Техника"
        } else {
            return ws
        }}).filter((ws) => {
            if (showHint.checked) {
            return ws.places > 0
        } else {
            return ws
        }})
}
function CreateList() {
    categoryList.innerHTML = ""

    getFiltered().forEach((ws) => {
        const item = document.createElement('li')
        item.textContent = `${ws.id} · ${ws.title} · ${ws.category} · ${ws.places} · ${ws.description}`

        const button = document.createElement('button')
        button.textContent = "Подробнее"
        button.addEventListener('click', () => {
            categoryListMassege.textContent = ws.title + ": " + ws.description
        })

        item.append(button)
        categoryList.append(item)
    })
}

CreateList()

list.addEventListener('change', CreateList)
showHint.addEventListener('change', CreateList)

showTitles.addEventListener('click', () => {
    const titles = getFiltered().map((ws) => ws.title)

    if (titles.length > 0) {
        namelist.textContent = titles.join(", ")
    } else {
        namelist.textContent = "Мастер-классы не найдены"
    }
})