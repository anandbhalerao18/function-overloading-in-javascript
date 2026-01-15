function createFunctionOverloader() {
  const overloadRegistry = [];
  function registerOverload(expectedTypes, implementation) {
    overloadRegistry.push({
      expectedTypes, implementation
    });
  }
  function overloadedFunction(...receivedArgs) {
    for (const overload of overloadRegistry) {
      //check argument count
      if (overload.expectedTypes.length !== receivedArgs.length) {
        continue;
      }
      //check argument types
      const typesMatch = overload.expectedTypes.every(
        (expectedType, index) =>
          expectedType === "any" || typeof receivedArgs[index] === expectedType
      );
      //Execute matched overload
      if (typesMatch) {
        return overload.implementation(...receivedArgs);
      }
    }
    throw new Error("No matching overload found for the given args... ");
  }
  overloadedFunction.addOverload = registerOverload;
  return overloadedFunction;
}
