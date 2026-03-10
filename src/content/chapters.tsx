import React from 'react'
import SoftmaxWidget from '../components/widgets/SoftmaxWidget'
import PositionEncodingWidget from '../components/widgets/PositionEncodingWidget'
import AttentionMatrixWidget from '../components/widgets/AttentionMatrixWidget'

export interface Chapter {
  id: string
  number: number
  title: string
  slug: string
  description: string
  content: React.ReactNode
}

export const chapters: Chapter[] = [
  {
    id: 'hero',
    number: 0,
    title: '概述',
    slug: 'hero',
    description: 'Transformer 深度解析 - 從數學原理到工業實現',
    content: null
  },
  {
    id: 'chapter1',
    number: 1,
    title: '注意機制：從直覺到數學',
    slug: 'attention-mechanism',
    description: '理解注意力機制的數學原理',
    content: (
      <>
        <section className="mb-8">
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">1.1 注意作為軟尋址</h2>
          <p className="text-gray-600 dark:text-gray-300 mb-4">
            給定查詢向量 q，一組鍵 k₁, ..., kₙ 和對應的值 v₁, ..., vₙ，注意力的輸出為：
          </p>
          <div className="math-block overflow-x-auto">
            <div className="text-center text-lg">
              Attention(q, K, V) = Σᵢ <sup>exp(q · kᵢ)</sup>⁄<sub>Σⱼ exp(q · kⱼ)</sub> · vᵢ
            </div>
          </div>
        </section>

        <section className="mb-8">
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">1.2 縮放因子的數學必要性</h2>
          <p className="text-gray-600 dark:text-gray-300 mb-4">
            當 d_k 較大時，點積 q · k 的值可能很大，導致 softmax 進入梯度極小的區域（飽和區）。
          </p>
          <div className="math-block overflow-x-auto">
            <div className="text-center text-lg">
              Attention(Q, K, V) = softmax(<sup>QK<sup>T</sup></sup>⁄<sub>√d<sub>k</sub></sub>)V
            </div>
          </div>
        </section>

        <section className="mb-8">
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">1.3 代碼實現</h2>
          <div className="bg-gray-900 rounded-lg p-4 overflow-x-auto">
            <pre className="text-sm text-gray-100 font-mono">
{`import torch
import torch.nn as nn
import torch.nn.functional as F
import math

class ScaledDotProductAttention(nn.Module):
    def __init__(self, dropout=0.1):
        super().__init__()
        self.dropout = nn.Dropout(dropout)
    
    def forward(self, q, k, v, mask=None):
        d_k = q.size(-1)
        scores = torch.matmul(q, k.transpose(-2, -1)) / math.sqrt(d_k)
        
        if mask is not None:
            scores = scores.masked_fill(mask == 0, -1e9)
        
        attention_weights = F.softmax(scores, dim=-1)
        attention_weights = self.dropout(attention_weights)
        output = torch.matmul(attention_weights, v)
        
        return output, attention_weights`}
            </pre>
          </div>
        </section>

        <section className="mb-8">
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">1.4 互動演示：縮放點積注意力</h2>
          <SoftmaxWidget />
        </section>
      </>
    )
  },
  {
    id: 'chapter2',
    number: 2,
    title: '多頭注意力：信息論與集成視角',
    slug: 'multi-head-attention',
    description: '探索多頭注意力的理論基礎',
    content: (
      <>
        <section className="mb-8">
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">2.1 為什麼需要多頭？</h2>
          <p className="text-gray-600 dark:text-gray-300 mb-4">
            單頭注意力只能在一種子空間中計算相似度。多頭機制允許模型聯合關注來自不同表示子空間的信息。
          </p>
          <ul className="list-disc list-inside text-gray-600 dark:text-gray-300 space-y-2">
            <li>有的頭關注局部依賴</li>
            <li>有的頭關注長程依賴</li>
            <li>有的頭捕捉句法關係</li>
            <li>有的頭捕捉語義關係</li>
          </ul>
        </section>

        <section className="mb-8">
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">2.2 多頭的數學形式</h2>
          <div className="math-block overflow-x-auto">
            <div className="text-center text-lg">
              head<sub>i</sub> = Attention(XW<sup>Q</sup><sub>i</sub>, XW<sup>K</sup><sub>i</sub>, XW<sup>V</sup><sub>i</sub>)
            </div>
          </div>
          <p className="text-gray-600 dark:text-gray-300 mt-4">
            多頭輸出為拼接後線性投影：
          </p>
          <div className="math-block overflow-x-auto">
            <div className="text-center text-lg">
              MultiHead(X) = Concat(head<sub>1</sub>, ..., head<sub>h</sub>)W<sup>O</sup>
            </div>
          </div>
        </section>

        <section className="mb-8">
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">2.3 互動演示：多頭注意力矩陣</h2>
          <AttentionMatrixWidget />
        </section>
      </>
    )
  },
  {
    id: 'chapter3',
    number: 3,
    title: '位置編碼：從絕對到相對',
    slug: 'positional-encoding',
    description: '深入理解位置編碼的設計',
    content: (
      <>
        <section className="mb-8">
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">3.1 絕對位置編碼</h2>
          <p className="text-gray-600 dark:text-gray-300 mb-4">
            Transformer 本身不具备顺序信息，因為自注意力是置換等變的。原始 Transformer 使用正弦位置編碼：
          </p>
          <div className="math-block overflow-x-auto">
            <div className="text-center text-lg">
              PE<sub>(pos,2i)</sub> = sin(pos / 10000<sup>2i/d</sup>)<br/>
              PE<sub>(pos,2i+1)</sub> = cos(pos / 10000<sup>2i/d</sup>)
            </div>
          </div>
        </section>

        <section className="mb-8">
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">3.2 相對位置編碼</h2>
          <p className="text-gray-600 dark:text-gray-300 mb-4">
            為了更好的外推能力和捕捉相對關係，許多工作引入相對位置編碼。Transformer-XL 將絕對位置編碼替換為相對位置編碼：
          </p>
          <div className="math-block overflow-x-auto">
            <div className="text-center text-lg">
              A<sub>i,j</sub> = q<sub>i</sub><sup>T</sup>k<sub>j</sub> + q<sub>i</sub><sup>T</sup>w<sup>R</sup><sub>i-j</sub>
            </div>
          </div>
        </section>

        <section className="mb-8">
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">3.3 互動演示：位置編碼波形</h2>
          <PositionEncodingWidget />
        </section>
      </>
    )
  },
  {
    id: 'chapter4',
    number: 4,
    title: '前饋網絡與激活函數',
    slug: 'feedforward-network',
    description: 'FFN 的角色與激活函數選擇',
    content: (
      <>
        <section className="mb-8">
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">4.1 FFN 的數學形式</h2>
          <p className="text-gray-600 dark:text-gray-300 mb-4">
            前饋網絡（FFN）是每個 Transformer 層的重要組成部分，對每個位置獨立應用相同的多層感知機：
          </p>
          <div className="math-block overflow-x-auto">
            <div className="text-center text-lg">
              FFN(x) = GELU(xW<sub>1</sub> + b<sub>1</sub>)W<sub>2</sub> + b<sub>2</sub>
            </div>
          </div>
        </section>

        <section className="mb-8">
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">4.2 激活函數比較</h2>
          <div className="overflow-x-auto">
            <table className="min-w-full bg-white dark:bg-gray-800 rounded-lg">
              <thead>
                <tr className="bg-gray-100 dark:bg-gray-700">
                  <th className="px-4 py-2 text-left">激活函數</th>
                  <th className="px-4 py-2 text-left">公式</th>
                  <th className="px-4 py-2 text-left">優點</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-t dark:border-gray-600">
                  <td className="px-4 py-2">ReLU</td>
                  <td className="px-4 py-2">max(0, x)</td>
                  <td className="px-4 py-2">計算簡單</td>
                </tr>
                <tr className="border-t dark:border-gray-600">
                  <td className="px-4 py-2">GELU</td>
                  <td className="px-4 py-2">xΦ(x)</td>
                  <td className="px-4 py-2">平滑、非線性</td>
                </tr>
                <tr className="border-t dark:border-gray-600">
                  <td className="px-4 py-2">Swish</td>
                  <td className="px-4 py-2">xσ(x)</td>
                  <td className="px-4 py-2">非單調、平滑梯度</td>
                </tr>
              </tbody>
            </table>
</div>
        </section>
      </>
    )
  },
  {
    id: 'chapter5',
    number: 5,
    title: '歸一化：穩定訓練的關鍵',
    slug: 'normalization',
    description: 'Layer Normalization 與變體',
    content: (
      <>
        <section className="mb-8">
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">5.1 Layer Normalization</h2>
          <p className="text-gray-600 dark:text-gray-300 mb-4">
            Layer Normalization 在特徵維度上進行歸一化，對每個樣本獨立計算均值和方差：
          </p>
          <div className="math-block overflow-x-auto">
            <div className="text-center text-lg">
              μ = <sup>1</sup>⁄<sub>d</sub> Σⱼxⱼ<br/>
              σ² = <sup>1</sup>⁄<sub>d</sub> Σⱼ(xⱼ - μ)²<br/>
              LN(x) = <sup>x - μ</sup>⁄<sub>√(σ² + ε)</sub> ⊙ γ + β
            </div>
          </div>
        </section>

        <section className="mb-8">
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">5.2 Pre-LN vs Post-LN</h2>
          <p className="text-gray-600 dark:text-gray-300 mb-4">
            <strong>Pre-LN 的優點：</strong>梯度可以直接通過恆等分支流動，避免了 LN 可能帶來的梯度衰減。
          </p>
        </section>

        <section className="mb-8">
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">5.3 RMSNorm</h2>
          <div className="math-block overflow-x-auto">
            <div className="text-center text-lg">
              RMSNorm(x) = <sup>x</sup>⁄<sub>√(<sup>1</sup>⁄<sub>d</sub>Σⱼxⱼ² + ε)</sub> ⊙ γ
            </div>
          </div>
        </section>
      </>
    )
  },
  {
    id: 'chapter6',
    number: 6,
    title: '編碼器與解碼器',
    slug: 'encoder-decoder',
    description: 'Transformer 架構的核心組件',
    content: (
      <>
        <section className="mb-8">
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">6.1 編碼器結構</h2>
          <p className="text-gray-600 dark:text-gray-300 mb-4">
            編碼器由 N 個相同的層堆疊而成，每層包含：
          </p>
          <ul className="list-disc list-inside text-gray-600 dark:text-gray-300 space-y-2">
            <li>多頭自注意力子層</li>
            <li>前饋子層</li>
            <li>殘差連接和層歸一化</li>
          </ul>
        </section>

        <section className="mb-8">
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">6.2 解碼器設計</h2>
          <p className="text-gray-600 dark:text-gray-300 mb-4">
            解碼器每層包含三個子層：
          </p>
          <ol className="list-decimal list-inside text-gray-600 dark:text-gray-300 space-y-2">
            <li>掩碼多頭自注意力（防止關注未來位置）</li>
            <li>編碼器-解碼器多頭注意力</li>
            <li>前饋網絡</li>
          </ol>
        </section>
      </>
    )
  },
  {
    id: 'chapter7',
    number: 7,
    title: '訓練策略',
    slug: 'training-strategies',
    description: '從熱身到收斂的訓練技巧',
    content: (
      <>
        <section className="mb-8">
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">7.1 標籤平滑</h2>
          <div className="math-block overflow-x-auto">
            <div className="text-center text-lg">
              soft_label(y) = (1 - ε) · one_hot(y) + <sup>ε</sup>⁄<sub>|V|</sub>
            </div>
          </div>
        </section>

        <section className="mb-8">
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">7.2 Noam 學習率調度</h2>
          <div className="math-block overflow-x-auto">
            <div className="text-center text-lg">
              lr = d<sub>model</sub><sup>-0.5</sup> · min(step<sup>-0.5</sup>, step · warmup<sup>-1.5</sup>)
            </div>
          </div>
        </section>
      </>
    )
  },
  {
    id: 'chapter8',
    number: 8,
    title: '高效實現',
    slug: 'efficient-implementation',
    description: 'FlashAttention 與分散式訓練',
    content: (
      <>
        <section className="mb-8">
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">8.1 FlashAttention</h2>
          <p className="text-gray-600 dark:text-gray-300 mb-4">
            FlashAttention 通過分塊計算和重計算，將內存降至 O(n)，速度提升 2-4 倍。
          </p>
        </section>

        <section className="mb-8">
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">8.2 稀疏注意力模式</h2>
          <div className="overflow-x-auto">
            <table className="min-w-full bg-white dark:bg-gray-800 rounded-lg">
              <thead>
                <tr className="bg-gray-100 dark:bg-gray-700">
                  <th className="px-4 py-2 text-left">模式</th>
                  <th className="px-4 py-2 text-left">複雜度</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-t dark:border-gray-600">
                  <td className="px-4 py-2">滑動窗口</td>
                  <td className="px-4 py-2">O(n · w)</td>
                </tr>
                <tr className="border-t dark:border-gray-600">
                  <td className="px-4 py-2">LSH 注意力</td>
                  <td className="px-4 py-2">O(n)</td>
                </tr>
              </tbody>
            </table>
          </div>
        </section>
      </>
    )
  },
  {
    id: 'chapter9',
    number: 9,
    title: '預訓練與微調',
    slug: 'pretraining-finetuning',
    description: '從 BERT 到 GPT 的演變',
    content: (
      <>
        <section className="mb-8">
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">9.1 預訓練任務</h2>
          <div className="overflow-x-auto">
            <table className="min-w-full bg-white dark:bg-gray-800 rounded-lg">
              <thead>
                <tr className="bg-gray-100 dark:bg-gray-700">
                  <th className="px-4 py-2 text-left">模型</th>
                  <th className="px-4 py-2 text-left">預訓練任務</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-t dark:border-gray-600">
                  <td className="px-4 py-2">BERT</td>
                  <td className="px-4 py-2">MLM + NSP</td>
                </tr>
                <tr className="border-t dark:border-gray-600">
                  <td className="px-4 py-2">GPT</td>
                  <td className="px-4 py-2">自迴歸語言模型</td>
                </tr>
                <tr className="border-t dark:border-gray-600">
                  <td className="px-4 py-2">BART</td>
                  <td className="px-4 py-2">去噪自編碼</td>
                </tr>
              </tbody>
            </table>
          </div>
        </section>

        <section className="mb-8">
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">9.2 LoRA 原理</h2>
          <div className="math-block overflow-x-auto">
            <div className="text-center text-lg">
              h = W₀x + ΔWx = W₀x + BAx, 其中 B ∈ ℝ<sup>d×r</sup>, A ∈ ℝ<sup>r×k</sup>
            </div>
          </div>
        </section>
      </>
    )
  },
  {
    id: 'chapter10',
    number: 10,
    title: '評估與可解釋性',
    slug: 'evaluation-interpretability',
    description: '模型評估指標與可視化',
    content: (
      <>
        <section className="mb-8">
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">10.1 評估指標</h2>
          <div className="overflow-x-auto">
            <table className="min-w-full bg-white dark:bg-gray-800 rounded-lg">
              <thead>
                <tr className="bg-gray-100 dark:bg-gray-700">
                  <th className="px-4 py-2 text-left">指標</th>
                  <th className="px-4 py-2 text-left">適用任務</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-t dark:border-gray-600">
                  <td className="px-4 py-2">PPL</td>
                  <td className="px-4 py-2">語言模型</td>
                </tr>
                <tr className="border-t dark:border-gray-600">
                  <td className="px-4 py-2">BLEU</td>
                  <td className="px-4 py-2">機器翻譯</td>
                </tr>
                <tr className="border-t dark:border-gray-600">
                  <td className="px-4 py-2">ROUGE</td>
                  <td className="px-4 py-2">文本摘要</td>
                </tr>
              </tbody>
            </table>
          </div>
        </section>
      </>
    )
  },
  {
    id: 'chapter11',
    number: 11,
    title: '前沿研究',
    slug: 'frontier-research',
    description: '超越 Transformer 的新架構',
    content: (
      <>
        <section className="mb-8">
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">11.1 狀態空間模型（SSM）</h2>
          <p className="text-gray-600 dark:text-gray-300 mb-4">
            狀態空間模型（如 Mamba）將序列建模為連續系統的離散化，具有線性複雜度 O(n)：
          </p>
          <div className="math-block overflow-x-auto">
            <div className="text-center text-lg">
              h<sub>t</sub> = A̅h<sub>t-1</sub> + B̅x<sub>t</sub><br/>
              y<sub>t</sub> = C̅h<sub>t</sub> + D̅x<sub>t</sub>
            </div>
          </div>
        </section>

        <section className="mb-8">
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">11.2 湧現能力</h2>
          <ul className="list-disc list-inside text-gray-600 dark:text-gray-300 space-y-2">
            <li>上下文學習 (In-Context Learning)</li>
            <li>思維鏈 (Chain-of-Thought)</li>
            <li>指令遵循 (Instruction Following)</li>
          </ul>
        </section>
      </>
    )
  },
  {
    id: 'chapter12',
    number: 12,
    title: '實戰：Mini GPT',
    slug: 'mini-gpt',
    description: '從零實現一個 GPT 模型',
    content: (
      <>
        <section className="mb-8">
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">12.1 GPT 模型實現</h2>
          <div className="bg-gray-900 rounded-lg p-4 overflow-x-auto">
            <pre className="text-sm text-gray-100 font-mono">
{`import torch
import torch.nn as nn
import torch.nn.functional as F
import math

class GPTConfig:
    vocab_size = 50257
    n_positions = 1024
    n_embd = 768
    n_layer = 12
    n_head = 12
    dropout = 0.1

class CausalSelfAttention(nn.Module):
    def __init__(self, config):
        super().__init__()
        assert config.n_embd % config.n_head == 0
        
        self.c_attn = nn.Linear(config.n_embd, 3 * config.n_embd)
        self.c_proj = nn.Linear(config.n_embd, config.n_embd)
        self.n_head = config.n_head
        self.n_embd = config.n_embd
    
    def forward(self, x, layer_past=None):
        B, T, C = x.size()
        qkv = self.c_attn(x)
        q, k, v = qkv.split(self.n_embd, dim=2)
        
        k = k.view(B, T, self.n_head, C // self.n_head).transpose(1, 2)
        q = q.view(B, T, self.n_head, C // self.n_head).transpose(1, 2)
        v = v.view(B, T, self.n_head, C // self.n_head).transpose(1, 2)
        
        if layer_past is not None:
            past_k, past_v = layer_past
            k = torch.cat([past_k, k], dim=-2)
            v = torch.cat([past_v, v], dim=-2)
        
        # 注意力計算
        att = (q @ k.transpose(-2, -1)) * (1.0 / math.sqrt(k.size(-1)))
        att = att.masked_fill(torch.tril(att, diagonal=0) == 0, float('-inf'))
        att = F.softmax(att, dim=-1)
        
        y = att @ v
        y = y.transpose(1, 2).contiguous().view(B, T, C)
        
        return self.c_proj(y), (k, v)`}
            </pre>
          </div>
        </section>

        <section className="mb-8">
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">12.2 完整 GPT 類</h2>
          <div className="bg-gray-900 rounded-lg p-4 overflow-x-auto">
            <pre className="text-sm text-gray-100 font-mono">
{`class GPT(nn.Module):
    def __init__(self, config):
        super().__init__()
        self.wte = nn.Embedding(config.vocab_size, config.n_embd)
        self.wpe = nn.Embedding(config.n_positions, config.n_embd)
        self.h = nn.ModuleList([GPTLayer(config) for _ in range(config.n_layer)])
        self.ln_f = nn.LayerNorm(config.n_embd)
        self.lm_head = nn.Linear(config.n_embd, config.vocab_size, bias=False)
    
    def forward(self, input_ids):
        B, T = input_ids.size()
        pos = torch.arange(0, T, device=input_ids.device).unsqueeze(0)
        
        tok_emb = self.wte(input_ids)
        pos_emb = self.wpe(pos)
        x = tok_emb + pos_emb
        
        for layer in self.h:
            x = layer(x)
        
        x = self.ln_f(x)
        logits = self.lm_head(x)
        
        return logits`}
            </pre>
          </div>
        </section>
      </>
    )
  }
]
