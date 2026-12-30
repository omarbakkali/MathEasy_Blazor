window.drawComplexPlane = () => {

            // 1. Récupération du canvas

            const canvas = document.getElementById('complexPlane');

            if (!canvas) return;

            const ctx = canvas.getContext('2d');

            if (!ctx) return;

            const real = Number(canvas.dataset.real);
            const imaginary = Number(canvas.dataset.imaginary);

            if (!Number.isFinite(real) || !Number.isFinite(imaginary)) {
                return;
            }

            const w = canvas.width;
            const h = canvas.height;

            const pad = 58;

            // 2. Échelle du plan complexe

            const extent = Math.max(
                Math.abs(real),
                Math.abs(imaginary),
                4
            );

            const limit = Math.ceil(extent * 1.25);

            const unit = Math.min(
                (w - 2 * pad) / (2 * limit),
                (h - 2 * pad) / (2 * limit)
            );

            const ox = w / 2;
            const oy = h / 2;

            const px = (value) => ox + value * unit;
            const py = (value) => oy - value * unit;

            const mx = px(real);
            const my = py(imaginary);

            // 3. Calcul du module et de l'argument

            const modulus = Math.sqrt(
                real * real + imaginary * imaginary
            );

            const theta = Math.atan2(imaginary, real);

            const thetaDegrees = theta * 180 / Math.PI;

            // 4. Initialisation du canvas

            ctx.clearRect(0, 0, w, h);

            ctx.fillStyle = '#ffffff';
            ctx.fillRect(0, 0, w, h);

            // 5. Grille et graduations

            ctx.strokeStyle = '#e5e7eb';
            ctx.lineWidth = 1;

            ctx.fillStyle = '#374151';
            ctx.font = '13px Arial';

            for (let k = -limit; k <= limit; k++) {

                const gx = px(k);
                const gy = py(k);

                // Lignes verticales

                ctx.beginPath();
                ctx.moveTo(gx, pad / 2);
                ctx.lineTo(gx, h - pad / 2);
                ctx.stroke();

                // Lignes horizontales

                ctx.beginPath();
                ctx.moveTo(pad / 2, gy);
                ctx.lineTo(w - pad / 2, gy);
                ctx.stroke();

                // Graduations

                if (k !== 0) {

                    ctx.fillText(
                        String(k),
                        gx - 4,
                        oy + 19
                    );

                    ctx.fillText(
                        String(k),
                        ox - 22,
                        gy + 4
                    );
                }
            }

            // 6. Axes réel et imaginaire avec flèches

            ctx.strokeStyle = '#111827';
            ctx.lineWidth = 2;

            const arrow = (x1, y1, x2, y2) => {

                ctx.beginPath();
                ctx.moveTo(x1, y1);
                ctx.lineTo(x2, y2);
                ctx.stroke();

                const angle = Math.atan2(
                    y2 - y1,
                    x2 - x1
                );

                const len = 10;

                ctx.beginPath();
                ctx.moveTo(x2, y2);

                ctx.lineTo(
                    x2 - len * Math.cos(angle - Math.PI / 6),
                    y2 - len * Math.sin(angle - Math.PI / 6)
                );

                ctx.lineTo(
                    x2 - len * Math.cos(angle + Math.PI / 6),
                    y2 - len * Math.sin(angle + Math.PI / 6)
                );

                ctx.closePath();
                ctx.fillStyle = '#111827';
                ctx.fill();
            };

            // Axe réel

            arrow(
                pad / 2,
                oy,
                w - pad / 2,
                oy
            );

            // Axe imaginaire

            arrow(
                ox,
                h - pad / 2,
                ox,
                pad / 2
            );

            // Labels des axes

            ctx.fillStyle = '#111827';
            ctx.font = 'bold 16px Arial';

            ctx.fillText(
                'Re(z)',
                w - pad / 2 - 45,
                oy - 12
            );

            ctx.fillText(
                'Im(z)',
                ox + 12,
                pad / 2 + 5
            );

            ctx.fillText(
                'O',
                ox - 17,
                oy + 20
            );

            // 7. Projections du point M

            ctx.setLineDash([6, 5]);

            ctx.strokeStyle = '#64748b';
            ctx.lineWidth = 1.5;

            // Projection verticale

            ctx.beginPath();
            ctx.moveTo(mx, my);
            ctx.lineTo(mx, oy);
            ctx.stroke();

            // Projection horizontale

            ctx.beginPath();
            ctx.moveTo(mx, my);
            ctx.lineTo(ox, my);
            ctx.stroke();

            ctx.setLineDash([]);

            // 8. Vecteur OM en bleu

            ctx.strokeStyle = '#2563eb';
            ctx.lineWidth = 3;

            ctx.beginPath();
            ctx.moveTo(ox, oy);
            ctx.lineTo(mx, my);
            ctx.stroke();

            // Flèche du vecteur OM

            const vectorAngle = Math.atan2(
                my - oy,
                mx - ox
            );

            const arrowLength = 12;

            ctx.fillStyle = '#2563eb';

            ctx.beginPath();
            ctx.moveTo(mx, my);

            ctx.lineTo(
                mx - arrowLength * Math.cos(vectorAngle - Math.PI / 6),
                my - arrowLength * Math.sin(vectorAngle - Math.PI / 6)
            );

            ctx.lineTo(
                mx - arrowLength * Math.cos(vectorAngle + Math.PI / 6),
                my - arrowLength * Math.sin(vectorAngle + Math.PI / 6)
            );

            ctx.closePath();
            ctx.fill();

            // 9. Module |z| en orange

            ctx.setLineDash([]);

            ctx.strokeStyle = '#f97316';
            ctx.lineWidth = 4;

            ctx.beginPath();
            ctx.moveTo(ox, oy);
            ctx.lineTo(mx, my);
            ctx.stroke();

            // Position du label du module

            const moduleLabelX = ox + (mx - ox) * 0.5;
            const moduleLabelY = oy + (my - oy) * 0.5;

            ctx.font = 'bold 16px Arial';
            ctx.fillStyle = '#f97316';

            ctx.fillText(
                `|z| = ${modulus.toFixed(2)}`,
                moduleLabelX + 10,
                moduleLabelY - 15
            );

            // 10. Argument θ : arc vert

            if (modulus > 0) {

                const arcRadius = 65;

                ctx.strokeStyle = '#16a34a';
                ctx.lineWidth = 4;

                ctx.beginPath();

                ctx.arc(
                    ox,
                    oy,
                    arcRadius,
                    0,
                    -theta,
                    theta > 0
                );

                ctx.stroke();

                // Position des labels de l'argument

                const middleAngle = -theta / 2;

                const labelX =
                    ox + (arcRadius + 25) * Math.cos(middleAngle);

                const labelY =
                    oy + (arcRadius + 25) * Math.sin(middleAngle);

                ctx.font = 'bold 16px Arial';
                ctx.fillStyle = '#16a34a';

                // Argument en radians

                ctx.fillText(
                    `θ = ${theta.toFixed(3)} rad`,
                    labelX - 25,
                    labelY
                );

                // Argument en degrés

                ctx.fillText(
                    `${thetaDegrees.toFixed(2)}°`,
                    labelX - 15,
                    labelY + 22
                );
            }

            // 11. Point M en rouge

            ctx.fillStyle = '#dc2626';

            ctx.beginPath();

            ctx.arc(
                mx,
                my,
                6,
                0,
                2 * Math.PI
            );

            ctx.fill();

            // Coordonnées du point M

            ctx.font = 'bold 16px Arial';
            ctx.fillStyle = '#dc2626';

            ctx.fillText(
                `M(${real.toFixed(2)} ; ${imaginary.toFixed(2)})`,
                mx + 10,
                my - 12
            );

        };
