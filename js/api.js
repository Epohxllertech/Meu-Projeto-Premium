/**
 * API BRIDGE - Conecta o Frontend ao Google Apps Script
 * Versão Final com suporte a Vendas, Notas e Clientes
 */

const GAS_URL = "https://script.google.com/macros/s/AKfycbwQ7YsUqC28tQqpxU0j-xVKIQZHOFCMH4YybWNgTxSd-XFxZYqKDtFh3STvjaztEiTt2w/exec";

export const API = {
    // 📊 Função para buscar estatísticas da planilha
    async getStats() {
        try {
            const response = await fetch(`${GAS_URL}?action=getStats`);
            const data = await response.json();
            return data;
        } catch (error) {
            console.error("Erro ao buscar stats:", error);
            return null;
        }
    },

    // 📄 Função para buscar dados de uma nota específica
    async getInvoice(id) {
        try {
            const response = await fetch(`${GAS_URL}?action=getInvoice&id=${id}`);
            if (!response.ok) throw new Error("Erro na resposta do servidor");
            
            const data = await response.json();
            return data;
        } catch (error) {
            console.error("Erro ao buscar nota fiscal:", error);
            throw error; 
        }
    },

    // 💾 Função para salvar uma venda/nota
    async saveSale(saleData) {
        try {
            const response = await fetch(GAS_URL, {
                method: 'POST',
                mode: 'no-cors', 
                cache: 'no-cache',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    action: 'saveSale',
                    ...saleData
                })
            });
            return { status: "Enviado com sucesso!" };
        } catch (error) {
            console.error("Erro ao salvar venda:", error);
            throw error;
        }
    },

    // 👥 Função para buscar todos os clientes
    async getClients() {
        try {
            const response = await fetch(`${GAS_URL}?action=getClients`);
            const data = await response.json();
            return data;
        } catch (error) {
            console.error("Erro ao buscar clientes:", error);
            return null;
        }
    },

    // ➕ Função para salvar novo cliente
    async saveClient(clientData) {
        try {
            const response = await fetch(GAS_URL, {
                method: 'POST',
                mode: 'no-cors',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    action: 'saveClient',
                    ...clientData
                })
            });
            return { status: "Sucesso" };
        } catch (error) {
            console.error("Erro ao salvar cliente:", error);
            throw error;
        }
    }
}; // <--- A CHAVE DE FECHAMENTO DO OBJETO DEVE FICAR AQUI NO FINAL!
