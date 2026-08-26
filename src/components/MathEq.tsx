import type { ReactNode } from "react"

interface MathContainerProps {
  children: ReactNode
  caption?: string
}

export function MathContainer({ children, caption }: MathContainerProps) {
  return (
    <div className="math-container">
      <div className="math-wrapper">{children}</div>
      {caption && <div className="math-caption">{caption}</div>}
    </div>
  )
}

export function CosineSimEq() {
  return (
    <MathContainer caption="Equation 1: Cosine Similarity between token vectors A and B">
      <math display="block" className="math-element">
        <mrow>
          <mtext>Cosine Similarity</mtext>
          <mo>(</mo>
          <mi>A</mi>
          <mo>,</mo>
          <mi>B</mi>
          <mo>)</mo>
          <mo>=</mo>
          <mi>cos</mi>
          <mo>(</mo>
          <mi>&theta;</mi>
          <mo>)</mo>
          <mo>=</mo>
          <mfrac>
            <mrow>
              <mi>A</mi>
              <mo>&middot;</mo>
              <mi>B</mi>
            </mrow>
            <mrow>
              <mo>&#x2225;</mo>
              <mi>A</mi>
              <mo>&#x2225;</mo>
              <mo>&#x2225;</mo>
              <mi>B</mi>
              <mo>&#x2225;</mo>
            </mrow>
          </mfrac>
        </mrow>
      </math>
    </MathContainer>
  )
}

export function PositionalEq() {
  return (
    <MathContainer caption="Equation 2: Sinusoidal Positional Encoding for even and odd dimensions">
      <div className="flex flex-col gap-4 items-center">
        <math display="block" className="math-element">
          <mrow>
            <mi>P</mi>
            <msub>
              <mi>E</mi>
              <mrow>
                <mo>(</mo>
                <mi>pos</mi>
                <mo>,</mo>
                <mn>2</mn>
                <mi>i</mi>
                <mo>)</mo>
              </mrow>
            </msub>
            <mo>=</mo>
            <mi>sin</mi>
            <mo>(</mo>
            <mfrac>
              <mi>pos</mi>
              <msup>
                <mn>10000</mn>
                <mfrac>
                  <mrow>
                    <mn>2</mn>
                    <mi>i</mi>
                  </mrow>
                  <msub>
                    <mi>d</mi>
                    <mtext>model</mtext>
                  </msub>
                </mfrac>
              </msup>
            </mfrac>
            <mo>)</mo>
          </mrow>
        </math>
        <math display="block" className="math-element">
          <mrow>
            <mi>P</mi>
            <msub>
              <mi>E</mi>
              <mrow>
                <mo>(</mo>
                <mi>pos</mi>
                <mo>,</mo>
                <mn>2</mn>
                <mi>i</mi>
                <mo>+</mo>
                <mn>1</mn>
                <mo>)</mo>
              </mrow>
            </msub>
            <mo>=</mo>
            <mi>cos</mi>
            <mo>(</mo>
            <mfrac>
              <mi>pos</mi>
              <msup>
                <mn>10000</mn>
                <mfrac>
                  <mrow>
                    <mn>2</mn>
                    <mi>i</mi>
                  </mrow>
                  <msub>
                    <mi>d</mi>
                    <mtext>model</mtext>
                  </msub>
                </mfrac>
              </msup>
            </mfrac>
            <mo>)</mo>
          </mrow>
        </math>
      </div>
    </MathContainer>
  )
}

export function AttentionEq() {
  return (
    <MathContainer caption="Equation 3: Scaled Dot-Product Self-Attention (Vaswani et al., 2017)">
      <math display="block" className="math-element">
        <mrow>
          <mtext>Attention</mtext>
          <mo>(</mo>
          <mi>Q</mi>
          <mo>,</mo>
          <mi>K</mi>
          <mo>,</mo>
          <mi>V</mi>
          <mo>)</mo>
          <mo>=</mo>
          <mtext>softmax</mtext>
          <mo>(</mo>
          <mfrac>
            <mrow>
              <mi>Q</mi>
              <msup>
                <mi>K</mi>
                <mi>T</mi>
              </msup>
            </mrow>
            <msqrt>
              <msub>
                <mi>d</mi>
                <mi>k</mi>
              </msub>
            </msqrt>
          </mfrac>
          <mo>)</mo>
          <mi>V</mi>
        </mrow>
      </math>
    </MathContainer>
  )
}

export function SoftmaxEq() {
  return (
    <MathContainer caption="Equation 4: Softmax function normalization across vocabulary dimensions">
      <math display="block" className="math-element">
        <mrow>
          <mtext>softmax</mtext>
          <msub>
            <mrow>
              <mo>(</mo>
              <mi>x</mi>
              <mo>)</mo>
            </mrow>
            <mi>i</mi>
          </msub>
          <mo>=</mo>
          <mfrac>
            <msup>
              <mi>e</mi>
              <msub>
                <mi>x</mi>
                <mi>i</mi>
              </msub>
            </msup>
            <mrow>
              <msubsup>
                <mo>&sum;</mo>
                <mrow>
                  <mi>j</mi>
                  <mo>=</mo>
                  <mn>1</mn>
                </mrow>
                <mi>V</mi>
              </msubsup>
              <msup>
                <mi>e</mi>
                <msub>
                  <mi>x</mi>
                  <mi>j</mi>
                </msub>
              </msup>
            </mrow>
          </mfrac>
        </mrow>
      </math>
    </MathContainer>
  )
}

export function FFNEq() {
  return (
    <MathContainer caption="Equation 5: Position-wise Feed-Forward Network using two linear transformations and an activation function">
      <math display="block" className="math-element">
        <mrow>
          <mtext>FFN</mtext>
          <mo>(</mo>
          <mi>x</mi>
          <mo>)</mo>
          <mo>=</mo>
          <mtext>max</mtext>
          <mo>(</mo>
          <mn>0</mn>
          <mo>,</mo>
          <mi>x</mi>
          <msub>
            <mi>W</mi>
            <mn>1</mn>
          </msub>
          <mo>+</mo>
          <msub>
            <mi>b</mi>
            <mn>1</mn>
          </msub>
          <mo>)</mo>
          <msub>
            <mi>W</mi>
            <mn>2</mn>
          </msub>
          <mo>+</mo>
          <msub>
            <mi>b</mi>
            <mn>2</mn>
          </msub>
        </mrow>
      </math>
    </MathContainer>
  )
}

export function LayerNormEq() {
  return (
    <MathContainer caption="Equation 6: Layer Normalization, center, rescale, then learn to shift and stretch">
      <div className="flex flex-col gap-4 items-center">
        <math display="block" className="math-element">
          <mrow>
            <mi>&mu;</mi>
            <mo>=</mo>
            <mfrac>
              <mn>1</mn>
              <mi>d</mi>
            </mfrac>
            <munderover>
              <mo>&sum;</mo>
              <mrow>
                <mi>i</mi>
                <mo>=</mo>
                <mn>1</mn>
              </mrow>
              <mi>d</mi>
            </munderover>
            <msub>
              <mi>x</mi>
              <mi>i</mi>
            </msub>
          </mrow>
        </math>
        <math display="block" className="math-element">
          <mrow>
            <msup>
              <mi>&sigma;</mi>
              <mn>2</mn>
            </msup>
            <mo>=</mo>
            <mfrac>
              <mn>1</mn>
              <mi>d</mi>
            </mfrac>
            <munderover>
              <mo>&sum;</mo>
              <mrow>
                <mi>i</mi>
                <mo>=</mo>
                <mn>1</mn>
              </mrow>
              <mi>d</mi>
            </munderover>
            <msup>
              <mrow>
                <mo>(</mo>
                <msub>
                  <mi>x</mi>
                  <mi>i</mi>
                </msub>
                <mo>&minus;</mo>
                <mi>&mu;</mi>
                <mo>)</mo>
              </mrow>
              <mn>2</mn>
            </msup>
          </mrow>
        </math>
        <math display="block" className="math-element">
          <mrow>
            <mtext>LayerNorm</mtext>
            <mo>(</mo>
            <mi>x</mi>
            <mo>)</mo>
            <mo>=</mo>
            <mi>&gamma;</mi>
            <mo>&middot;</mo>
            <mfrac>
              <mrow>
                <mi>x</mi>
                <mo>&minus;</mo>
                <mi>&mu;</mi>
              </mrow>
              <msqrt>
                <mrow>
                  <msup>
                    <mi>&sigma;</mi>
                    <mn>2</mn>
                  </msup>
                  <mo>+</mo>
                  <mi>&epsilon;</mi>
                </mrow>
              </msqrt>
            </mfrac>
            <mo>+</mo>
            <mi>&beta;</mi>
          </mrow>
        </math>
      </div>
    </MathContainer>
  )
}

export function ResidualEq() {
  return (
    <MathContainer caption="Equation 7: Residual (Skip) Connection, gradient highway through deep layers">
      <div className="flex flex-col gap-4 items-center">
        <math display="block" className="math-element">
          <mrow>
            <mi>y</mi>
            <mo>=</mo>
            <mi>x</mi>
            <mo>+</mo>
            <mi>F</mi>
            <mo>(</mo>
            <mi>x</mi>
            <mo>)</mo>
          </mrow>
        </math>
        <div className="flex flex-col gap-2 text-xs text-slate-600 items-center">
          <math display="block" className="math-element" style={{ fontSize: "0.95em" }}>
            <mrow>
              <mtext>where </mtext>
              <mi>F</mi>
              <mo>(</mo>
              <mi>x</mi>
              <mo>)</mo>
              <mo>=</mo>
              <mtext>Sublayer</mtext>
              <mo>(</mo>
              <mi>x</mi>
              <mo>)</mo>
              <mtext> (attention or FFN)</mtext>
            </mrow>
          </math>
        </div>
      </div>
    </MathContainer>
  )
}
