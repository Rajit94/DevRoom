export const Language_Versions = {
  javascript: "18.15.0",
  typescript: "5.0.3",
  python: "3.10.0",
  java: "15.0.2",
  csharp: "6.12.0",
  php: "8.2.3",
};

export const Code_Snippets = {
  javascript: `\nfunction helloWorld() {\n  console.log("Hello, World!");\n}\n\nhelloWorld();\n`,
  typescript: `\nfunction helloWorld(): void {\n  console.log("Hello, World!");\n}\n\nhelloWorld();\n`,
  python: `\ndef helloWorld():\n  print("Hello, World!")\n\nhelloWorld()\n`,
  java: `\npublic class Main {\n  public static void main(String[] args) {\n    System.out.println("Hello, World!");\n  }\n}\n`,
  csharp: `\nclass Program\n{\n    static void Main()\n    {\n        System.Console.WriteLine("Hello, World!");\n    }\n}\n`,
  php: `\n<?php\nfunction helloWorld() {\n  echo "Hello, World!";\n}\n\nhelloWorld();\n`,
  c: `\n#include <stdio.h>\n\nint main() {\n  printf("Hello, World!\\n");\n  return 0;\n}\n`,
  cpp: `\n#include <iostream>\n\nint main() {\n  std::cout << "Hello, World!" << std::endl;\n  return 0;\n}\n`,
  go: `\npackage main\n\nimport "fmt"\n\nfunc main() {\n  fmt.Println("Hello, World!")\n}\n`,
  rust: `\nfn main() {\n  println!("Hello, World!");\n}\n`,
};
