function reUse(template,product) {
    let output = template.replace('{{%Name%}}',product.name)
  output = output.replace('{{%eyecolor%}}',product.eyeColor)
    output = output.replace('{{%fruit%}}',product.favoriteFruit)
    output = output.replace('{{%country%}}',product.company.location.country)
    output = output.replace('{{%ID%}}',product.index)
    output = output.replace('{{%gender%}}',product.gender)
    output = output.replace('{{%email%}}',product.company.email)
    output = output.replace('{{%age%}}',product.age)
    output = output.replace('{{%company%}}',product.company.title)
    return output
  }
  export default reUse