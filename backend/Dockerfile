# O backend do console, para o Render: compila o núcleo e o console, copia as
# dependências (o núcleo entre elas) e roda o console.
FROM maven:3.9-eclipse-temurin-17 AS build
WORKDIR /app
COPY . .
RUN mvn -q -pl console -am -DskipTests -DincludeScope=runtime \
    -DoutputDirectory=target/deps package dependency:copy-dependencies

FROM eclipse-temurin:17-jre
WORKDIR /app
COPY --from=build /app/console/target/classes classes/
COPY --from=build /app/console/target/deps deps/
CMD ["java", "-cp", "classes:deps/*", "poo.console.Main"]
