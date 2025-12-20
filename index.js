async function getData() {
    const url = "api.php";
    try {
        const response = await fetch(url);
        if (!response.ok) {
            throw new Error(`Response status: ${response.status}`);
        }
        const result = await response.json();
        const membersData = result["members"]
        const members = []
        Object.entries(membersData).forEach(([playerKey]) => {
            Object.entries(membersData[playerKey]).forEach(([key]) => {
                let tempArray = [key, membersData[playerKey][key]['contributed']]
                members.push(tempArray)
            })
        })
        console.log(members)
        let csvContent = "data:text/csv;charset=utf-8," + members.map(e => e.join(",")).join("\n");
        var encodedUri = encodeURI(csvContent);
        window.open(encodedUri);
    } catch (error) {
        console.error(error.message);
    }

}
getData()
