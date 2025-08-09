const arr = [`olma`, `banan`, `gilos`, `shaftoli`]

alert(`arryning boshlangich uzunligi ${arr.length}`)

console.log(arr)

if(confirm(`siz royhatga yangi meva qoshmoqchimisiz`)){
    const yangiMeva = prompt(`yangi meva nomini ayting`)

    if(yangiMeva){
        arr.push(yangiMeva.trim().toLocaleLowerCase())
        alert(`${yangiMeva} qo'shildi`)
        console.log(arr)
    }else{
        alert(`hech qanday meva qo'shilmadi`)
        console.log(arr)
    }
}else{
    const savol =  prompt(`nima uchun??? (sabab)`)
    alert(`men sizni tushundim sog' bo'ling`)
    console.log(arr)
}

if(confirm(`meva olib tashlashni istaysizmi`)){
    const mevaOlish = prompt(`olib tashlanishi kerak bo'lgan meva nomini ayting \n ${arr.join(` , `)}`)
    const index = arr.indexOf(mevaOlish.trim().toLocaleLowerCase())

    if(index !== -1){
        arr.splice(index, 1)
        alert(`${mevaOlish} olib tashlandi`)
        console.log(arr)
    }else{
        alert(`bu meva ro'yhatta yo'q`)
        console.log(arr)
    }
}else{
    alert(`ha albatta, haridingiz uchun tashakkur`)
}
