---
title: "concepts and random walks and random measurements"
slug: "concepts-and-random-walks"
date: "13/12/2026"
sortDate: "2026-12-13"
homepagePinned: true
readTime: ""
pinned: false
teaser: ""
aiDisclosure:
  - icon: fingerprint
    text: "This blogpost majorly has human contributions."
  - icon: seven-finger-hand
    text: "LLMs were used for auditing, brainstorming, and formatting throughout the blogpost."
sources:
  - label: "Complete proofs (PDF)"
    url: "/sources/11_abstractions/walk-proofs.pdf"
  - label: "LaTeX source (.tex)"
    url: "/sources/11_abstractions/walk-proofs.tex"
thumbnail: "/assets/thumbnails/random-walk-comet.jpg"
---

When introducing my friends and colleagues to the subject of this blogpost, I somewhat annoyingly made them go through a little exercise. In the grid shown below, I asked them to tell me by which frame they had a reasonably good idea of what was being drawn. 

*Images by リポ・トウ (@riposhima) on X.*
![Figure 1](/assets/CONDENSATION/A4-1.png)


And then, when they had given me their answers, I asked them a slightly more annoying question - why *that* frame? What had I added since the previous frame? "Well, it's got four legs, and flappy ears, and also, somewhat of a tail, so I think what's being drawn here is a dog." I then asked them whether the *features* they had identified were present in similarly drawn images of other dogs.

![Figure 2](/assets/CONDENSATION/A4-2.png)


By this time, I could see the "get-to-the-point" expression on most of their faces, and I said, "Well, the features we have just identified are candidates for what are called Natural Latents!"


## Natural Latents

As it turns out, John Wentworth and David Lorell also [discuss dogs](https://www.lesswrong.com/posts/mMEbfooQzMwJERAJJ/natural-latents-the-concepts)! Say I were to describe the first dog to you, solely to help you guess what the second one looked like. Which of the details in my drawing could I have saved myself the trouble of describing?

Loosely, a Natural Latent could be thought of as a piece of information which is ubiquitous and important. What would we like "ubiquitous" and "important" to mean, [more formally](https://arxiv.org/pdf/2509.03780#page=3)?

**Mediator -** A variable $\Lambda$ is a mediator for $X_1,\ldots,X_n$ if the observations are jointly conditionally independent given $\Lambda$.

$$
\boxed{
\mathbb{P}(X_1=x_1,\ldots,X_n=x_n\mid\Lambda=\lambda)
=
\prod_{i=1}^{n}\mathbb{P}(X_i=x_i\mid\Lambda=\lambda)
}
\tag{M}
$$

**Redund -** A variable $\Lambda$ is a redund for $X_1,\ldots,X_n$ if each observation $X_i$ determines $\Lambda$. Equivalently, the conditional entropy of $\Lambda$ given any individual observation vanishes.

$$
\boxed{H(\Lambda\mid X_i)=0\qquad\text{for every }i}
\tag{R}
$$

**Natural latent -** A variable $\Lambda$ is a natural latent for $X_1,\ldots,X_n$ if it is both a mediator and a redund. What if, say, the ears were discernible in two of the drawings and missing altogether in the third? It would be convenient to be able to talk about information common to *some* of the observations. This is where we borrow the formalism of [condensation](https://www.sameisenstat.net/doc/condensation.pdf#page=13) from Sam Eisenstat.

Consider an observation set $X = \{X_1, \dots X_n\}$, for $I = \{1, \dots, n\}$. For each non-empty subset $A \subseteq I$, construct an auxiliary variable $Y_A$, such that $X_i$ can be recovered from the collection of auxiliary variables whose indices contain $i$. Formally -

$$
\exists f_i \quad X_i = f_i((Y_A)_{A\ni i}) \quad \forall \quad i \in I
$$

Call this the *reconstruction* requirement. To borrow [Abram Demski's way of thinking about condensation](https://www.lesswrong.com/posts/BstHXPgQyfeNnLjjp/condensation), say I had compressed all three drawings into one file. How much of it would you have to read if you were only interested in the second dog?

How much information should we attribute to $Y_A$, given that each time we ask for it we would also be given every $Y_B$ for which $B$ is a strict superset of $A$?

$$
\begin{aligned}
Y_{\supset A} &= ( Y_B \mid A \subset B \subseteq I )\\[6pt]
w_A &= H(Y_A | Y_{\supset A})
\end{aligned}
$$

The new variable, $w_A$ could be thought of as a *weight* of $Y_A$ - it accounts for the information available only when $Y_A$ is called. As an example, consider the set $\{X_1, X_2, X_3\}$. While considering the *weight* of $Y_{\{1,2\}}$, we must account for it by conditioning it on $Y_{\{1, 2, 3\}}$, since we would already have paid for $Y_{\{1,2,3\}}$ on requesting either $X_1$ or $X_2$. Then, introduce a *gap* - the difference between the information carried by each $Y$ under consideration, and the raw informational content of the corresponding variables $X$. Formally, consider requesting the observations indexed by $K$ and their respective auxiliary variables -

$$
\begin{gathered}
K \subseteq I\\[6pt]
F_K = \{A \mid A \cap K \neq \varnothing\}\\[6pt]
e_Y(K) = \sum_{A \in F_K} w_A - H(X_K)
\end{gathered}
$$

The sum in the last line is Eisenstat's *conditioned score*. [Satya Benson](https://satyabenson.com/writing/condensation-conditions-conditioned-score) points out a particularly convenient way of seeing where the gap comes from. Add and subtract $H(Y_{F_K})$, i.e. the joint entropy of the auxiliary variables we have just called -

$$
\begin{aligned}
e_Y(K)&=\left(\sum_{A\in F_K}w_A-H(Y_{F_K})\right)\\[6pt]
&\quad + H(Y_{F_K}\mid X_K)
\end{aligned}
$$

Where we have used $H(X_K\mid Y_{F_K})=0$ by reconstruction. The first term is how much we could have saved ourselves by describing all the auxiliary variables jointly. And even if this were $0$, we could have paid for information we never asked for! Say I gave you the second drawing. Could you reconstruct the portion of the file you had to read to get it? The second term measures how much of that portion you *couldn't* reconstruct.

Ideally, we would like $e_Y(K)=0$ irrespective of which observations were requested. How badly could we do if you were allowed to pick $K$ *after* I had picked $Y$? Define the worst gap to be -

$$
G(Y)=\max_{\varnothing\ne K\subseteq I}e_Y(K)
$$


## Random Walks

Say two agents agree on the joint distribution of the observations, but have formed different representations (or, "notions") of what they observed. When could I translate from your representation to mine and vice versa? A consequence of Wentworth and Lorell's [translatability results](https://arxiv.org/pdf/2509.03780#page=6) is that if both agents have arrived at exact natural latents, each is a function of the other.

In [§1.2.2 of *Research directions in condensation: varieties of objectivity*](https://www.lesswrong.com/posts/89GJeixwhFHLWxNbX/research-directions-in-condensation-varieties-of-objectivity), Eisenstat suggests a particularly nice example. Say we were both observing a random walk. I could divide the walk into two intervals, record the position at the point of division, and repeat the exercise on either side. You could do much the same thing, picking entirely different points of division. How much of my description of the walk could you recover from a few entries in yours?

A slightly different question to ask would be - were I to show the *same* agent the *same* walk twice, would it help the agent to be able to form different notions of it the second time around?

Consider a random walk starting at $0$, and taking independent steps of $\pm 1$ with equal probability. Say we observe the walk at $n$ arbitrary (but fixed) points in time -

$$
\begin{aligned}
S_0 &= 0, \qquad S_t = \sum_{j=1}^t \xi_j, \qquad p(\xi_j=1)=p(\xi_j=-1)=1/2\\[6pt]
X &= (S_{t_1}, S_{t_2}, \dots, S_{t_n}), \qquad 1 \leq t_1 < t_2 < \dots < t_n
\end{aligned}
$$

Call the collection of auxiliary variables $Y$ a *condensation* of $X$. A deterministic condensation assigns to each realisation $x$ of the walk a certain $y=f(x)$. A stochastic condensation is free to sample a $y$ from a distribution $p(y\mid x)$ peculiar to $x$. How much worse off are we by insisting on the former? In terms of the worst gap defined above, we would like to compare -

$$
\epsilon_{\text{det}} = \inf_f G(f(X)) \qquad \text{and} \qquad
\epsilon_{\text{stoch}} = \inf_{p(y\mid x)} G(Y)
$$

Where we take the infimum (the greatest lower bound) over all condensations of the respective kinds satisfying the reconstruction requirement. Since one could always assign probability $1$ to $f(x)$, $\epsilon_{\text{stoch}} \leq \epsilon_{\text{det}}$. Could the inequality be strict?

Wentworth and Lorell [asked a closely related question](https://www.lesswrong.com/posts/e9KwDDdAxborNSuCd/usd500-bounty-problem-are-approximately-deterministic) for a *single* latent and two observations. [Lorell's proof](https://www.lesswrong.com/posts/TgboJpeN95bs84odk/redux-stochastic-natural-latent-implies-deterministic) shows that for two finite observations one can make the latent deterministic at the expense of at most a constant factor in the *sum* of the naturality errors. In some unpublished notes, Satya Benson asks the analogous question for condensations. Here we get to pick a whole collection of auxiliary variables, and it is the *largest* gap over all requests that we are interested in.

Consider observing the walk at $t=1,2$. Call the variable common to both observations $C=Y_{\{1,2\}}$, and set $Y_{\{1\}}=S_1$ and $Y_{\{2\}}=S_2$[^1]. Say we were to assign $C$ as follows -

$$
\begin{array}{c|cccc}
(S_1,S_2) & (-1,-2) & (-1,0) & (1,0) & (1,2)\\ \hline
p(C=1\mid S_1,S_2) & 0 & 1/2 & 1 & 1
\end{array}
$$

i.e. on being shown a walk which first went left and then came back to the origin, toss a coin!

Say I were to ask for the first observation. I would be paying $H(C)+H(S_1\mid C)$ for $H(S_1)$ bits of information. By the chain rule, the difference is simply $H(C\mid S_1)$. Similarly, on asking for the second observation, the gap would be $H(C\mid S_2)$. Now, consider tossing the coin *once*, and using the outcome of this toss every subsequent time we are shown $(-1,0)$. We have two possible deterministic condensations -

$$
\begin{array}{c|cc}
C(-1,0) & H(C\mid S_1) & H(C\mid S_2)\\ \hline
0 & 0 & 1/2\\
1 & 1/2 & 0
\end{array}
$$

Rather conveniently, for either observation I ask for, there is a choice of the coin toss for which the gap is $0$. Rather inconveniently, I have to decide the outcome of the toss *before* you tell me which observation you intend to ask for.

In fact the best deterministic condensation has a worst gap of $1/2$ a bit, while tossing the coin afresh gives a worst gap of $0.405639\dots$ bits[^2]. What happens if we were to make a large number of observations?

## Deterministic condensations

Consider writing down every possible realisation $x$ of $X$, and against each $x$, independently sampling a $y$ from $p(y\mid x)$. Once written down, the list describes a deterministic function $f$. This is an instance of [randomised rounding](https://doi.org/10.1007/BF02579324). We could have sampled an entirely different list. What is the probability that the one we did sample has a small gap for *each* $K \subseteq I$?

It helps to distinguish between the probability $p(x)$ of observing a particular walk, and the probability of our having written down a particular list. For instance, in the example above, the probability of observing $(-1,0)$ is $1/4$, irrespective of which of the two lists we wrote down. The probability of writing down either particular list is $1/2$.

Fix a request $K$. For ease of exposition, suppose we could assign a cost $c_K(x,y)$ to writing $y$ against $x$, such that the gap is the average of these costs[^3]. Call the cost incurred at $x$ by our randomly drawn function $V_{K,x}=c_K(x,f(x))$. The deterministic and stochastic gaps for $K$ are then, respectively -

$$
\begin{aligned}
Z_K &= \sum_x p(x)V_{K,x}\\[6pt]
\mu_K &= \sum_x p(x)\sum_y p(y\mid x)c_K(x,y)\\[6pt]
&= \sum_x p(x)\mathbb E_f[V_{K,x}] = \mathbb E_f[Z_K]
\end{aligned}
$$

Where the expectation is over the choice of $f$. This already tells us that for any $K$, there is an $f$ which does at least as well as the stochastic condensation. As we saw with the coin toss, we would like to interchange the "any" and the "there is".

How much could the gap vary with our choice of $f$? Say for the time being that all the costs lay between $0$ and $1$. Since we sampled the entries independently, writing $p_*=\max_x p(x)$ -

$$
\begin{aligned}
\operatorname{Var}_f(Z_K)&=\sum_x p(x)^2\operatorname{Var}_f(V_{K,x})\\[6pt]
&\leq \sum_xp(x)^2\leq p_*\sum_xp(x)=p_*
\end{aligned}
$$

For instance, on observing each of the first $n$ steps of the walk, $p_*=2^{-n}$. The standard deviation of the gap for a particular request is thus at most $2^{-n/2}$. There is a slight problem with this argument - in going from $n$ to $n+1$ observations, we have also approximately doubled the number of requests which could be made of the agent!

How unlikely would a bad choice of $f$ have to be for a particular $K$? There are $2^n-1$ non-empty subsets of $I$. Say the probability of doing badly on any *particular* request were at most $2^{-n}$. By the union bound, the probability of doing badly on *at least one* request would be at most $(2^n-1)2^{-n}<1$. And thus, there exists an $f$ which does well on all the requests! It remains to decide what constitutes doing "badly".

Suppose $0\leq V_{K,x}\leq b_x$ and let $B=\max_x p(x)b_x$ be the most any one entry in our list could contribute to the gap. For an arbitrary $a$ and $\theta>0$, by Markov's inequality[^4] -

$$
\begin{aligned}
\Pr_f(Z_K\geq a)
&=\Pr_f(e^{\theta Z_K}\geq e^{\theta a})\\[6pt]
&\leq e^{-\theta a}\mathbb E_f[e^{\theta Z_K}]\\[6pt]
&=e^{-\theta a}\prod_x\mathbb E_f[e^{\theta p(x)V_{K,x}}]
\end{aligned}
$$

The last equality is also the reason for having exponentiated $Z_K$ in the first place. We sampled the entries against different $x$'s independently of one another, and can thus evaluate the expectation of the product one entry at a time. The gaps for different $K$'s could well be dependent - in the two step example, knowing which of the two individual gaps was $0$ told us precisely what the other gap was.

Call the largest permissible exponent for an individual entry $\lambda=\theta B$. For $0\leq v\leq\lambda$, $e^v-1\leq ve^v\leq ve^\lambda$. Substituting $v=\theta p(x)V_{K,x}$, and using $1+u\leq e^u$ -

$$
\begin{aligned}
\mathbb E_f[e^{\theta p(x)V_{K,x}}]
&\leq 1+\theta p(x)e^\lambda\mathbb E_f[V_{K,x}]\\[6pt]
&\leq \exp\left(\theta p(x)e^\lambda\mathbb E_f[V_{K,x}]\right)\\[12pt]
\therefore \Pr_f(Z_K\geq a)
&\leq \exp\left(-\theta a+\theta e^\lambda\sum_xp(x)\mathbb E_f[V_{K,x}]\right)\\[6pt]
&=\exp\left(-\theta(a-e^\lambda\mu_K)\right)
\end{aligned}
$$

To use the union bound we would like this probability to be at most $2^{-n}$. Equating the last expression to $2^{-n}$ gives us -

$$
\begin{gathered}
\theta(a-e^\lambda\mu_K)=n\ln 2\\[6pt]
\therefore a=e^\lambda\mu_K+\frac{nB\ln 2}{\lambda}
\end{gathered}
$$

And thus, by the union bound argument above, there is a *single* deterministic condensation for which $Z_K\leq e^\lambda\mu_K+nB\ln(2)/\lambda$ for every $K$. Maximising over $K$ and taking the infimum over the stochastic condensations would give us the desired comparison. Accounting for the fact that our costs are conditional entropies introduces an additional factor of $1+\lambda$[^5] -

$$
\boxed{\epsilon_{\text{det}}\leq (1+\lambda)e^\lambda\epsilon_{\text{stoch}}+\frac{nB\ln 2}{\lambda}}
\qquad B=\max_x p(x)\left(1+\ln\frac1{p(x)}\right)
$$

## The approximation ratio

We seem to have made very little use of the fact that the observations were of a random walk. How likely is it that we observe a *particular* $x$? Say we observe the walk at times $3,7,10$. Specifying that the walk was at $1,3,2$ at these times is equivalent to specifying that it displaced itself by $1,2,-1$ in the three respective intervals. And the latter three events are independent!

Whatever the length of an interval, the probability of a certain displacement is at most $1/2$ - even given all but the last step, at most one of the two choices of the last step would give us the displacement we asked for. Therefore, for $n$ observations -

$$
\begin{gathered}
p_* = \max_x p(x)\leq 2^{-n}\\[6pt]
\therefore B\leq 2^{-n}(1+n\ln 2)
\end{gathered}
$$

Say we were to observe the walk at every step. The first two observations alone would force a constant lower bound on $\epsilon_{\text{stoch}}$ by the pair estimate below. For small $\lambda>0$, $(1+\lambda)e^\lambda-1=O(\lambda)$. Dividing through by $\epsilon_{\text{stoch}}$ we have -

$$
0\leq\frac{\epsilon_{\text{det}}}{\epsilon_{\text{stoch}}}-1
\leq O(\lambda)+O\left(\frac{n^2 2^{-n}}{\lambda}\right)
$$

We were free to pick $\theta$, and are thus free to pick $\lambda$. Equating $\lambda$ and $n^2 2^{-n}/\lambda$ gives us $\lambda=n2^{-n/2}$.

What if I were to observe the walk at $1$ and then, say, at $10^{10}$? How much information would I be paying for twice if I were to simply describe the two observations separately? Very little. In fact, by spacing out the observations sufficiently, one could make the denominator of our ratio arbitrarily small. Fortunately, this also makes the probability of observing any particular $x$ smaller!

More formally, let $t_0=0$, $d_i=t_i-t_{i-1}$ and $r=\max_{2\leq i\leq n}\min\{t_{i-1}/d_i,1\}$. A lower bound on the gap for a pair of observations gives us $\epsilon_{\text{stoch}}\geq r/80$ in nats[^6]. If $r<1$, each of the fifth, sixth, seventh and eighth intervals has length at least $4/r$. The probability of any particular displacement in $d$ steps is at most $1/\sqrt{d+1}$, and thus for each of these four intervals, at most $\sqrt r/2$. Why four? We would like to pick up a factor of $(\sqrt r)^4=r^2$. For $n\geq 8$ -

$$
\begin{aligned}
p_* &\leq (1/2)^{n-4}(\sqrt r/2)^4=2^{-n}r^2\\[6pt]
B &\leq 2^{-n}r^2(1+n\ln2+2\ln(1/r))\\[6pt]
&\leq 2^{-n}r(1+n\ln2)
\end{aligned}
$$

Where the last inequality follows from $r\ln(1/r)\leq 1-r$. The same bound holds trivially for $r=1$. And thus the $r$ in $B$ cancels out with the $r$ in the lower bound on $\epsilon_{\text{stoch}}$, allowing us to make the very same choice of $\lambda$, irrespective of when we observed the walk -

$$
\boxed{\sup_{1\leq t_1<\dots<t_n}\left(\frac{\epsilon_{\text{det}}}{\epsilon_{\text{stoch}}}-1\right)=O(n2^{-n/2})}
$$

Coming back to the agents, we could have asked two quite different questions. Would the two agents arrive at the same notion of the walk? And how much would it cost either agent to stick to *one* notion each time it was shown the same walk? We have answered the latter. We have said very little about whether the notions the two agents decided to stick to resemble one another at all!

[^1]:[1] Say we were given all the $Y_A$'s for which $i\in A$ and $|A|>1$. The only additional information required to reconstruct $X_i$ could be obtained from $Y_{\{i\}}$. And thus -

    $$
    H(X_i\mid Y_{\supset\{i\}})\leq H(Y_{\{i\}}\mid Y_{\supset\{i\}})
    $$

    Replacing $Y_{\{i\}}$ by $X_i$ cannot increase its weight, leaving all the other weights unaltered. [Alfred Harwood](https://www.lesswrong.com/posts/nGZn2Sd7EiC77kkPG/condensation-motivation-and-definitions) gives a nice example of the conditioning here. How much thinner could I make a book on fluid mechanics if I knew that everyone who picked it up also had a copy of my book on differential equations?

[^2]:[2] If two walks with the same $S_1$ are assigned different values of $C$ deterministically, $H(C\mid S_1)\geq 1/2$. Otherwise $C$ is a function of $S_1$. A constant leaves a gap of $I(S_1;S_2)=1/2$ on requesting both observations, and a non-constant function leaves $H(C\mid S_2)=1/2$.

    For the stochastic assignment, $p(C=1\mid S_1=-1)=1/4$ and $p(C=1\mid S_2=0)=3/4$. In all the other cases the individual observation determines $C$. Writing $h(p)=-p\log_2p-(1-p)\log_2(1-p)$, and using $p(C=1)=5/8$, we have -

    $$
    \begin{gathered}
    e_Y(\{1\})=e_Y(\{2\})=h(1/4)/2\\[6pt]
    e_Y(\{1,2\})=1/2+h(1/4)-h(5/8)\\[4pt]
    =0.356844\dots
    \end{gathered}
    $$

    This suffices to show a strict inequality. In the subsequent calculation all logarithms are natural and the gaps are in nats. Changing the base of the logarithm leaves the ratio unaltered.

[^3]:[3] There is a sleight of hand here. Reassigning $C$ for $(-1,0)$ changes the probability of $C=1$, and thus the cost of describing $C=1$ even for $(1,2)$, whose assignment we never tampered with! One could continue to use the probabilities of the original stochastic condensation to calculate the costs. For a variable distributed as $p$, the excess cost of using probabilities $q$ is the Kullback-Leibler divergence -
    $$
    D_{\rm KL}(p\Vert q)=\sum_x p(x)\ln\frac{p(x)}{q(x)}\geq 0
    $$

    Apply this conditionally to each $Y_A$. More precisely, call the original joint distribution $P$, and construct $Q$ by sampling each $Y_A$ from $P(Y_A\mid Y_{\supset A})$, larger sets first. Every superset of an $A$ in $F_K$ is itself in $F_K$, so we could have sampled all of $F_K$ first. Call the shared variables in $F_K$ $U_K$, and the distributions of $X_K$ under $P,Q$ respectively $p_K,q_K$. Splitting the negative logarithm of $Q(X_K,U_K)$ into two terms and subtracting $H(X_K)$ gives -
    $$
    \begin{aligned}
    D_K&=D_{\rm KL}(p_K\Vert q_K)\\[4pt]
    \ell_K(x,u)&=-\ln Q(U_K=u_K\mid X_K=x_K)\\[4pt]
    e_Y(K)&=D_K+\mathbb E_P[\ell_K(X,U)]
    \end{aligned}
    $$

    Where $U=U_I$. For the sampled function the same calculation gives an upper bound $D_K+\sum_xp(x)\ell_K(x,f(x))$, since we continued using the old conditional probabilities. $D_K$ is fixed throughout, so we need only bound the fluctuations of the second term.

[^4]:[4] For $W\geq 0$ and $a>0$, the contribution to $\mathbb E[W]$ from the event $W\geq a$ alone is at least $a\Pr(W\geq a)$. Here we apply this to $W=e^{\theta Z_K}$ with threshold $e^{\theta a}$.

[^5]:[5] A value of $u$ could be arbitrarily unlikely given $x$, so a bound on $p(x)$ alone does not bound $\ell_K(x,u)$. Let $g=G(Y)$ and write $v_+=\max\{v,0\}$. Define -

    $$
    \begin{aligned}
    b_x&=1+\ln(1/p(x))\\[5pt]
    s_x&=\ln(p(x)/q_I(x))\\[5pt]
    R&=\ell_I+(s_x-1)_+
    \end{aligned}
    $$

    Then $\ell_K\leq-\ln Q(x,u)\leq b_x+R$, and $\mathbb E_P R\leq g$ by $(s-1)_+\leq s-1+e^{-s}$ and the preceding expression for $e_Y(I)$.

    On drawing $u$ against $x$, retain it with probability $e^{-zR}$, where $z=\theta p(x)$. Otherwise label $Y_I$ with $x$ itself, setting the remaining shared variables to constants. Retained entries have a common blank label in addition to their original $Y_I$. If the total probability of the labelled entries is $m$, the entropy of the label is at most $\sum_{\rm labelled}p(x)b_x$, since $-(1-m)\ln(1-m)\leq m$. A non-blank label determines every other variable. We can thus charge $V=\ell_K$ on retaining an entry and $V=b_x$ otherwise, in addition to the fixed $D_K$.

    Why this peculiar probability of retaining an entry? Write $\ell=\ell_K(x,u)$, $b=b_x$ and $M=\mathbb E[e^{zV}-1\mid x,u]$. Taking the expectation over the choice of whether or not to retain the entry -
    $$
    \begin{aligned}
    M&=e^{-zR}(e^{z\ell}-1)+(1-e^{-zR})(e^{zb}-1)\\[6pt]
    &\leq z\ell e^{z(\ell-R)}+zR\cdot zb e^{zb}\\[6pt]
    &\leq ze^\lambda(\ell+\lambda R)
    \end{aligned}
    $$

    The $R$ in the exponent cancels the excess over $b$. Averaging over $u$ and multiplying over $x$ as before replaces $e^\lambda\mu_K$ in the bound by -

    $$
    D_K+e^\lambda(\mathbb E_P\ell_K+\lambda\mathbb E_P R)
    \leq (1+\lambda)e^\lambda g
    $$

    This gives the additional factor of $1+\lambda$.

[^6]:[6] The pair estimate used here is Proposition 4 of *When does randomization help condensation?* For observations $L=S_a$ and $T=S_{a+d}$, every condensation of the entire walk has $G(Y)\geq\min\{a/d,1\}/80$. One way of thinking about the estimate is to predict a function of $T$ given $L$, interchange equally long blocks of steps immediately before and after $a$, and make the prediction again. The value of $T$ is unchanged. A small gap would force the predictions to agree closely on average. Sections 5 and 6 make this precise. For a different use of the same idea, see Wentworth and Lorell's [discussion of resampling](https://www.lesswrong.com/posts/NHKCtSXgFieDAyWt2/calculating-natural-latents-via-resampling). Applying the estimate to each consecutive pair and taking the largest lower bound gives $r/80$. The other estimate used here follows from the central binomial coefficient -

    $$
    \max_j p(S_d=j)=2^{-d}\binom d{\lfloor d/2\rfloor}\leq \frac{1}{\sqrt{d+1}}
    $$
