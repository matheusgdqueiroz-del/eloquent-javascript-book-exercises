// My solution

message = "#"
for (let i = 0; i < 7; i++) {
  console.log(message);
  message += "#";
};

// Book's solution
// There's no need to set a variable outside the loop, just use the full power of the for loop

for (let line = "#"; line.length < 8; line += "#")
  console.log(line);