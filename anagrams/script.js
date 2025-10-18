function checkAnagram() {
    const word1 = document.getElementById('word1').value.toLowerCase().replace(/[^a-z]/g, '');
    const word2 = document.getElementById('word2').value.toLowerCase().replace(/[^a-z]/g, '');
    const resultDiv = document.getElementById('result');

    if (!word1 || !word2) {
        resultDiv.textContent = 'Please enter both words';
        resultDiv.className = 'result error';
        return;
    }

    const sortedWord1 = word1.split('').sort().join('');
    const sortedWord2 = word2.split('').sort().join('');

    if (sortedWord1 === sortedWord2) {
        resultDiv.textContent = `"${word1}" and "${word2}" are anagrams!`;
        resultDiv.className = 'result success';
    } else {
        resultDiv.textContent = `"${word1}" and "${word2}" are not anagrams.`;
        resultDiv.className = 'result error';
    }
}