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
        Object.entries(membersData).forEach(([guildRank]) => {
            Object.entries(membersData[guildRank]).forEach(([playerName]) => {
                let tempArray = [playerName, membersData[guildRank][playerName]['contributed']]
                members.push(tempArray)
            })
        })
        console.log(members)
        let csvContent = "data:text/csv;charset=utf-8," + members.map(e => e.join(",")).join("\n");
        let encodedUri = encodeURI(csvContent);
        window.open(encodedUri);
    } catch (error) {
        console.error(error.message);
    }

}
getData()
