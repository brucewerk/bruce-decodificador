// Adicione estas funções ao useHistory:

const exportHistory = useCallback(() => {
  try {
    const data = JSON.stringify(history, null, 2);
    const blob = new Blob([data], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = `bruce-history-${new Date().toISOString().split("T")[0]}.json`;
    link.click();
    URL.revokeObjectURL(url);
    notify.success("Histórico exportado!");
  } catch (error) {
    console.error("Erro ao exportar:", error);
    notify.error("Erro ao exportar histórico");
  }
}, [history]);

const importHistory = useCallback(
  async (file: File) => {
    try {
      const text = await file.text();
      const data = JSON.parse(text);

      if (!Array.isArray(data)) {
        throw new Error("Formato inválido");
      }

      // Importa cada item
      for (const item of data) {
        await create({
          dialect: item.dialect || "vog",
          mode: item.mode || "encode",
          input: item.input || "",
          output: item.output || "",
          title: item.title || "",
          tags: item.tags || [],
        });
      }

      notify.success(`${data.length} itens importados!`);
      refresh();
    } catch (error) {
      console.error("Erro ao importar:", error);
      notify.error("Erro ao importar histórico");
    }
  },
  [create, refresh],
);

// Retorne as novas funções
return {
  // ... existing returns
  exportHistory,
  importHistory,
};
