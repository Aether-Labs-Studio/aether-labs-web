(function () {
  const FONT_MONO = '"Fira Code", "SFMono-Regular", Consolas, Menlo, monospace';

  function clamp(value, min, max) {
    return Math.min(max, Math.max(min, value));
  }

  function mapRange(value, inMin, inMax, outMin, outMax) {
    if (inMax === inMin) {
      return outMin;
    }

    const ratio = (value - inMin) / (inMax - inMin);
    return outMin + (outMax - outMin) * ratio;
  }

  function createCanvasRuntime(canvas, drawFrame, options) {
    if (!canvas) {
      return null;
    }

    const context = canvas.getContext('2d');
    if (!context) {
      return null;
    }

    const settings = Object.assign(
      {
        minWidth: 240,
        minHeight: 180,
        maxDpr: 1.6,
      },
      options || {},
    );

    const state = {
      width: 0,
      height: 0,
      dpr: 1,
      frame: 0,
      lastTime: 0,
      reducedMotion: window.matchMedia('(prefers-reduced-motion: reduce)')
        .matches,
      isVisible: !document.hidden,
    };

    function resize() {
      const bounds = canvas.getBoundingClientRect();
      state.width = Math.max(
        settings.minWidth,
        Math.floor(bounds.width || canvas.clientWidth || settings.minWidth),
      );
      state.height = Math.max(
        settings.minHeight,
        Math.floor(bounds.height || canvas.clientHeight || settings.minHeight),
      );
      state.dpr = Math.min(window.devicePixelRatio || 1, settings.maxDpr);

      canvas.width = Math.floor(state.width * state.dpr);
      canvas.height = Math.floor(state.height * state.dpr);
      context.setTransform(state.dpr, 0, 0, state.dpr, 0, 0);

      if (typeof settings.onResize === 'function') {
        settings.onResize(state);
      }
    }

    function onVisibilityChange() {
      state.isVisible = !document.hidden;
    }

    function tick(time) {
      const delta = state.lastTime ? Math.min(40, time - state.lastTime) : 16;
      state.lastTime = time;

      if (state.isVisible) {
        drawFrame(context, state, delta, time);
      }

      state.frame = window.requestAnimationFrame(tick);
    }

    resize();
    document.addEventListener('visibilitychange', onVisibilityChange);
    window.addEventListener('resize', resize);
    state.frame = window.requestAnimationFrame(tick);

    return {
      destroy() {
        window.cancelAnimationFrame(state.frame);
        document.removeEventListener('visibilitychange', onVisibilityChange);
        window.removeEventListener('resize', resize);
      },
    };
  }

  function startHeroCanvas(canvas) {
    return createCanvasRuntime(
      canvas,
      function draw(context, state, delta, time) {
        const width = state.width;
        const height = state.height;
        const centerX = width * 0.54;
        const centerY = height * 0.48;
        const pulse = state.reducedMotion
          ? 0.5
          : (Math.sin(time * 0.0016) + 1) * 0.5;
        const drift = state.reducedMotion ? 0 : time * 0.00022;
        const ringBaseX = clamp(width * 0.2, 72, 168);
        const ringBaseY = clamp(height * 0.24, 64, 152);
        const coreRadius = clamp(Math.min(width, height) * 0.08, 20, 34);
        const productNodes = [
          {
            name: 'THE HIVE',
            short: 'MEMORY',
            color: '#F59E0B',
            orbitX: ringBaseX * 1.18,
            orbitY: ringBaseY * 0.76,
            angle: drift + 0.2,
            phase: 0.12,
          },
          {
            name: 'SENTINEL',
            short: 'DEFENSE',
            color: '#38BDF8',
            orbitX: ringBaseX * 0.94,
            orbitY: ringBaseY * 1.08,
            angle: drift + Math.PI * 0.84,
            phase: 0.38,
          },
          {
            name: 'NEXUS',
            short: 'VISUALIZE',
            color: '#A3A3A3',
            orbitX: ringBaseX * 1.28,
            orbitY: ringBaseY * 1.04,
            angle: drift + Math.PI * 1.52,
            phase: 0.66,
          },
        ];
        const infrastructureBands = [
          {
            label: 'VALIDATE',
            color: 'rgba(245, 158, 11, 0.55)',
            y: height * 0.18,
          },
          {
            label: 'ENFORCE',
            color: 'rgba(56, 189, 248, 0.52)',
            y: height * 0.5,
          },
          {
            label: 'AUDIT',
            color: 'rgba(248, 250, 252, 0.24)',
            y: height * 0.8,
          },
        ];

        context.clearRect(0, 0, width, height);
        context.fillStyle = '#080808';
        context.fillRect(0, 0, width, height);

        context.strokeStyle = 'rgba(245, 158, 11, 0.1)';
        context.strokeRect(0.5, 0.5, width - 1, height - 1);

        for (let gx = 26; gx < width; gx += 26) {
          context.strokeStyle = 'rgba(245, 158, 11, 0.028)';
          context.beginPath();
          context.moveTo(gx + 0.5, 0);
          context.lineTo(gx + 0.5, height);
          context.stroke();
        }

        for (let gy = 26; gy < height; gy += 26) {
          context.strokeStyle = 'rgba(245, 158, 11, 0.024)';
          context.beginPath();
          context.moveTo(0, gy + 0.5);
          context.lineTo(width, gy + 0.5);
          context.stroke();
        }

        infrastructureBands.forEach(function (band, index) {
          const travel = state.reducedMotion
            ? 0.7
            : (time / (2600 + index * 280) + index * 0.16) % 1;
          const x1 = width * 0.08;
          const x2 = width * 0.94;
          context.strokeStyle = band.color;
          context.lineWidth = 1;
          context.beginPath();
          context.moveTo(x1, band.y);
          context.lineTo(x2, band.y);
          context.stroke();

          const packetX = x1 + (x2 - x1) * travel;
          const packetColor =
            index === 0 ? '#F59E0B' : index === 1 ? '#38BDF8' : '#F8FAFC';
          context.fillStyle = packetColor;
          context.fillRect(packetX - 4, band.y - 4, 8, 8);

          context.fillStyle = 'rgba(248, 250, 252, 0.34)';
          context.font = '10px ' + FONT_MONO;
          context.textAlign = 'left';
          context.fillText(band.label, 12, band.y - 8);
        });

        context.save();
        context.translate(centerX, centerY);
        for (let ring = 0; ring < 3; ring += 1) {
          const alpha = 0.08 + ring * 0.035 + pulse * 0.02;
          context.strokeStyle = 'rgba(245, 158, 11, ' + alpha.toFixed(3) + ')';
          context.beginPath();
          context.ellipse(
            0,
            0,
            ringBaseX * (0.72 + ring * 0.2),
            ringBaseY * (0.64 + ring * 0.18),
            drift * (0.42 + ring * 0.08),
            0,
            Math.PI * 2,
          );
          context.stroke();
        }
        context.restore();

        productNodes.forEach(function (node, index) {
          const x = centerX + Math.cos(node.angle) * node.orbitX;
          const y = centerY + Math.sin(node.angle) * node.orbitY;
          const nodePulse = state.reducedMotion
            ? 0.5
            : (Math.sin(time * 0.0024 + index) + 1) * 0.5;
          const packetProgress = state.reducedMotion
            ? 0.72
            : (time / (1700 + index * 180) + node.phase) % 1;
          const packetX = centerX + (x - centerX) * packetProgress;
          const packetY = centerY + (y - centerY) * packetProgress;
          const sideAnchorX = x > centerX ? width * 0.92 : width * 0.12;
          const sideAnchorY = y;

          context.strokeStyle =
            'rgba(245, 158, 11, ' + (0.18 + nodePulse * 0.16).toFixed(3) + ')';
          context.beginPath();
          context.moveTo(centerX, centerY);
          context.lineTo(x, y);
          context.stroke();

          context.strokeStyle = 'rgba(245, 158, 11, 0.08)';
          context.beginPath();
          context.moveTo(x, y);
          context.lineTo(sideAnchorX, sideAnchorY);
          context.stroke();

          context.fillStyle = node.color;
          context.fillRect(packetX - 4, packetY - 4, 8, 8);

          context.fillStyle = '#111111';
          context.beginPath();
          context.arc(x, y, 18 + nodePulse * 2.4, 0, Math.PI * 2);
          context.fill();

          context.strokeStyle = node.color;
          context.lineWidth = 1.2;
          context.beginPath();
          context.arc(x, y, 20 + nodePulse * 2.6, 0, Math.PI * 2);
          context.stroke();

          context.fillStyle = node.color;
          context.beginPath();
          context.arc(x, y, 7 + nodePulse * 1.6, 0, Math.PI * 2);
          context.fill();

          context.fillStyle = 'rgba(248, 250, 252, 0.68)';
          context.font = '10px ' + FONT_MONO;
          context.textAlign = x > centerX ? 'right' : 'left';
          context.fillText(node.name, x > centerX ? x - 28 : x + 28, y - 6);
          context.fillText(node.short, x > centerX ? x - 28 : x + 28, y + 12);
        });

        context.fillStyle = '#111111';
        context.beginPath();
        context.arc(centerX, centerY, coreRadius + 10, 0, Math.PI * 2);
        context.fill();

        context.strokeStyle = 'rgba(245, 158, 11, 0.9)';
        context.lineWidth = 1.2;
        context.beginPath();
        context.arc(
          centerX,
          centerY,
          coreRadius + 4 + pulse * 2,
          0,
          Math.PI * 2,
        );
        context.stroke();

        context.fillStyle = 'rgba(245, 158, 11, 0.15)';
        context.beginPath();
        context.arc(centerX, centerY, coreRadius * 0.96, 0, Math.PI * 2);
        context.fill();

        context.fillStyle = '#F59E0B';
        context.beginPath();
        context.arc(
          centerX,
          centerY,
          coreRadius * 0.34 + pulse * 1.2,
          0,
          Math.PI * 2,
        );
        context.fill();

        context.fillStyle = '#F8FAFC';
        context.font = '11px ' + FONT_MONO;
        context.textAlign = 'center';
        context.fillText('AETHER CONTROL', centerX, centerY - coreRadius - 18);
        context.fillText(
          'AUTONOMOUS AGENT INFRASTRUCTURE',
          centerX,
          centerY + coreRadius + 24,
        );

        context.fillStyle = 'rgba(248, 250, 252, 0.76)';
        context.font = '10px ' + FONT_MONO;
        context.textAlign = 'left';
        context.fillText('FLAGSHIP CONTROL SURFACE', 16, 20);
        context.textAlign = 'right';
        context.fillText(
          'VALIDATION • ENFORCEMENT • LINEAGE',
          width - 16,
          height - 14,
        );
      },
      {
        minWidth: 240,
        minHeight: 220,
      },
    );
  }

  function startHiveCanvas(canvas) {
    return createCanvasRuntime(
      canvas,
      function draw(context, state, delta, time) {
        const width = state.width;
        const height = state.height;
        const centerY = height * 0.53;
        const phase = state.reducedMotion ? 0.76 : (time % 9000) / 9000;
        const pulse = state.reducedMotion
          ? 0.55
          : (Math.sin(time * 0.0018) + 1) * 0.5;
        const drift = state.reducedMotion ? 0 : time * 0.00018;
        const nodeRadius = clamp(width * 0.028, 18, 26);
        const swarmRadiusX = clamp(width * 0.28, 92, 380);
        const swarmRadiusY = clamp(height * 0.29, 86, 176);
        const coreY = height * 0.5;
        const laneStart = width * 0.14;
        const laneGap = clamp(width * 0.14, 54, 220);
        const pipeline = [
          {
            label: 'Modified',
            shortLabel: 'LOCAL',
            color: '#71717A',
            x: laneStart,
          },
          {
            label: 'Staged',
            shortLabel: 'VALIDATE',
            color: '#38BDF8',
            x: laneStart + laneGap,
          },
          {
            label: 'Committed',
            shortLabel: 'TRUSTED',
            color: '#F59E0B',
            x: laneStart + laneGap * 2,
          },
        ];
        const commitNode = pipeline[2];
        const centerX = Math.max(width * 0.58, commitNode.x + width * 0.16);
        const peers = [];
        const peerCount = clamp(Math.floor(width / 58), 8, 14);
        const consensusReady = phase > 0.56 || state.reducedMotion;
        const enterpriseOverlay = phase > 0.78 || state.reducedMotion;
        const outboundProgress = state.reducedMotion
          ? 1
          : clamp((phase - 0.58) / 0.34, 0, 1);
        const laneProgress = state.reducedMotion ? 1 : (time / 1500) % 1;

        context.clearRect(0, 0, width, height);
        context.fillStyle = '#080808';
        context.fillRect(0, 0, width, height);

        context.strokeStyle = 'rgba(245, 158, 11, 0.12)';
        context.lineWidth = 1;
        context.strokeRect(0.5, 0.5, width - 1, height - 1);

        for (let gx = 28; gx < width; gx += 28) {
          context.strokeStyle = 'rgba(245, 158, 11, 0.035)';
          context.beginPath();
          context.moveTo(gx + 0.5, 0);
          context.lineTo(gx + 0.5, height);
          context.stroke();
        }

        for (let gy = 28; gy < height; gy += 28) {
          context.strokeStyle = 'rgba(245, 158, 11, 0.03)';
          context.beginPath();
          context.moveTo(0, gy + 0.5);
          context.lineTo(width, gy + 0.5);
          context.stroke();
        }

        context.save();
        context.translate(centerX, centerY);
        for (let ring = 0; ring < 3; ring += 1) {
          const alpha = 0.07 + ring * 0.035 + pulse * 0.015;
          context.strokeStyle = 'rgba(245, 158, 11, ' + alpha.toFixed(3) + ')';
          context.beginPath();
          context.ellipse(
            0,
            0,
            swarmRadiusX * (0.52 + ring * 0.22),
            swarmRadiusY * (0.48 + ring * 0.2),
            drift * (0.8 + ring * 0.1),
            0,
            Math.PI * 2,
          );
          context.stroke();
        }
        context.restore();

        for (let index = 0; index < peerCount; index += 1) {
          const ratio = index / peerCount;
          const angle =
            ratio * Math.PI * 2 + drift * (index % 2 === 0 ? 1 : -0.72);
          const orbitMod = 0.82 + (index % 3) * 0.09;
          const peerX = centerX + Math.cos(angle) * swarmRadiusX * orbitMod;
          const peerY =
            centerY +
            Math.sin(angle) * swarmRadiusY * (0.72 + (index % 4) * 0.05);
          const trust = index % 4 === 0 ? 0.35 : index % 3 === 0 ? 0.62 : 0.9;
          const active = consensusReady && (index % 2 === 0 || phase > 0.7);
          peers.push({
            x: peerX,
            y: peerY,
            trust: trust,
            active: active,
            angle: angle,
          });
        }

        peers.forEach(function (peer, index) {
          const linkAlpha = activeLinkAlpha(peer.trust, peer.active, pulse);
          context.strokeStyle =
            'rgba(245, 158, 11, ' + linkAlpha.toFixed(3) + ')';
          context.beginPath();
          context.moveTo(commitNode.x, coreY);
          context.lineTo(peer.x, peer.y);
          context.stroke();

          if (peer.active) {
            const packetWave = state.reducedMotion
              ? 0.78
              : (time / (1350 + index * 60) + index * 0.17) % 1;
            const packetX = commitNode.x + (peer.x - commitNode.x) * packetWave;
            const packetY = coreY + (peer.y - coreY) * packetWave;
            const packetSize = 4 + peer.trust * 2;
            context.fillStyle =
              peer.trust > 0.6 ? '#F59E0B' : 'rgba(56, 189, 248, 0.85)';
            context.fillRect(
              packetX - packetSize / 2,
              packetY - packetSize / 2,
              packetSize,
              packetSize,
            );
          }
        });

        peers.forEach(function (peer) {
          const peerSize = 7 + peer.trust * 4;
          context.fillStyle = '#111111';
          context.beginPath();
          context.arc(peer.x, peer.y, peerSize + 4, 0, Math.PI * 2);
          context.fill();

          context.strokeStyle = peer.active
            ? 'rgba(245, 158, 11, 0.95)'
            : 'rgba(161, 161, 170, 0.45)';
          context.beginPath();
          context.arc(peer.x, peer.y, peerSize + 2, 0, Math.PI * 2);
          context.stroke();

          context.fillStyle =
            peer.trust > 0.6
              ? 'rgba(245, 158, 11, 0.9)'
              : 'rgba(56, 189, 248, 0.78)';
          context.beginPath();
          context.arc(
            peer.x,
            peer.y,
            Math.max(2.4, peerSize * 0.48),
            0,
            Math.PI * 2,
          );
          context.fill();
        });

        pipeline.forEach(function (node, index) {
          if (index < pipeline.length - 1) {
            context.strokeStyle = 'rgba(245, 158, 11, 0.16)';
            context.beginPath();
            context.moveTo(node.x + nodeRadius, coreY);
            context.lineTo(pipeline[index + 1].x - nodeRadius, coreY);
            context.stroke();
          }
        });

        pipeline.forEach(function (node, index) {
          const active =
            phase < 0.28
              ? index === 0
              : phase < 0.56
                ? index === 1
                : index === 2;
          const glow = active ? 1 : 0.34;
          const halo = 0.2 + glow * 0.18 + pulse * 0.04;

          context.fillStyle = 'rgba(17, 17, 17, 0.98)';
          context.beginPath();
          context.arc(node.x, coreY, nodeRadius + 6, 0, Math.PI * 2);
          context.fill();

          context.strokeStyle = node.color;
          context.lineWidth = 1;
          context.beginPath();
          context.arc(node.x, coreY, nodeRadius, 0, Math.PI * 2);
          context.stroke();

          context.fillStyle = 'rgba(245, 158, 11, ' + halo.toFixed(3) + ')';
          context.beginPath();
          context.arc(node.x, coreY, nodeRadius * 0.72, 0, Math.PI * 2);
          context.fill();

          context.fillStyle = node.color;
          context.beginPath();
          context.arc(node.x, coreY, nodeRadius * 0.28, 0, Math.PI * 2);
          context.fill();

          context.fillStyle = '#F8FAFC';
          context.font = '12px ' + FONT_MONO;
          context.textAlign = 'center';
          context.fillText(
            node.label.toUpperCase(),
            node.x,
            coreY + nodeRadius + 22,
          );

          context.fillStyle = 'rgba(248, 250, 252, 0.62)';
          context.font = '10px ' + FONT_MONO;
          context.fillText(node.shortLabel, node.x, coreY - nodeRadius - 16);
        });

        if (!state.reducedMotion) {
          const laneIndex = phase < 0.28 ? 0 : phase < 0.56 ? 1 : 1;
          const nextIndex = Math.min(laneIndex + 1, 2);
          const laneX =
            pipeline[laneIndex].x +
            (pipeline[nextIndex].x - pipeline[laneIndex].x) * laneProgress;
          context.fillStyle = pipeline[nextIndex].color;
          context.fillRect(laneX - 4, coreY - 4, 8, 8);
        }

        if (consensusReady) {
          const consensusX = width * 0.82;
          const consensusY = height * 0.16;
          const boxW = clamp(width * 0.19, 120, 168);
          const boxH = 60;
          const approvals = state.reducedMotion
            ? 3
            : Math.min(3, 1 + Math.floor(outboundProgress * 3.4));

          context.fillStyle = 'rgba(17, 17, 17, 0.94)';
          context.fillRect(
            consensusX - boxW / 2,
            consensusY - boxH / 2,
            boxW,
            boxH,
          );
          context.strokeStyle = 'rgba(56, 189, 248, 0.45)';
          context.strokeRect(
            consensusX - boxW / 2,
            consensusY - boxH / 2,
            boxW,
            boxH,
          );

          context.fillStyle = '#38BDF8';
          context.font = '11px ' + FONT_MONO;
          context.textAlign = 'center';
          context.fillText('AI QUORUM', consensusX, consensusY - 8);
          context.fillStyle = '#F8FAFC';
          context.font = '12px ' + FONT_MONO;
          context.fillText(
            approvals + ' / 3 signatures',
            consensusX,
            consensusY + 14,
          );

          for (let sig = 0; sig < 3; sig += 1) {
            const sigX = consensusX - 28 + sig * 28;
            const sigY = consensusY + 28;
            context.fillStyle =
              sig < approvals ? '#F59E0B' : 'rgba(113, 113, 122, 0.55)';
            context.fillRect(sigX - 6, sigY - 6, 12, 12);
          }
        }

        if (enterpriseOverlay) {
          const policyX = width * 0.18;
          const policyY = height * 0.16;
          const panelW = clamp(width * 0.22, 168, 260);
          const panelH = 72;

          context.fillStyle = 'rgba(17, 17, 17, 0.94)';
          context.fillRect(
            policyX - panelW / 2,
            policyY - panelH / 2,
            panelW,
            panelH,
          );
          context.strokeStyle = 'rgba(245, 158, 11, 0.38)';
          context.strokeRect(
            policyX - panelW / 2,
            policyY - panelH / 2,
            panelW,
            panelH,
          );
          context.fillStyle = '#F59E0B';
          context.font = '11px ' + FONT_MONO;
          context.textAlign = 'center';
          context.fillText('POLICY ACTIVE', policyX, policyY - 8);
          context.fillStyle = 'rgba(248, 250, 252, 0.82)';
          context.font = '10px ' + FONT_MONO;
          context.fillText('private swarm', policyX, policyY + 10);
          context.fillText('signed broadcast', policyX, policyY + 26);
        }

        context.fillStyle = 'rgba(248, 250, 252, 0.76)';
        context.font = '10px ' + FONT_MONO;
        context.textAlign = 'left';
        context.fillText('SHARED MEMORY MESH', 16, 20);
        context.textAlign = 'right';
        context.fillText(
          'CONSENSUS • REPUTATION • PROPAGATION',
          width - 16,
          height - 14,
        );
      },
      {
        minWidth: 240,
        minHeight: 260,
      },
    );

    function activeLinkAlpha(trust, active, pulse) {
      const base = active ? 0.18 : 0.06;
      return clamp(
        base + trust * 0.26 + pulse * (active ? 0.08 : 0.02),
        0.06,
        0.42,
      );
    }
  }

  function startSentinelCanvas(canvas) {
    return createCanvasRuntime(
      canvas,
      function draw(context, state, delta, time) {
        const width = state.width;
        const height = state.height;
        const centerX = width * 0.5;
        const centerY = height * 0.5;
        const clientX = width * 0.13;
        const serverX = width * 0.87;
        const hubY = height * 0.18;
        const auditY = height * 0.82;
        const inboundY = height * 0.38;
        const outboundY = height * 0.62;
        const controlRadius = clamp(width * 0.112, 36, 58);
        const pulse = state.reducedMotion
          ? 0.58
          : (Math.sin(time * 0.0018) + 1) * 0.5;
        const drift = state.reducedMotion ? 0 : time * 0.00016;
        const safeInbound = state.reducedMotion ? 0.72 : (time / 2200) % 1;
        const blockedInbound = state.reducedMotion
          ? 0.86
          : (time / 2800 + 0.24) % 1;
        const safeOutbound = state.reducedMotion
          ? 0.28
          : (time / 2400 + 0.22) % 1;
        const redactOutbound = state.reducedMotion
          ? 0.82
          : (time / 3100 + 0.58) % 1;
        const policySync = state.reducedMotion
          ? 0.44
          : (time / 2600 + 0.16) % 1;
        const auditFlow = state.reducedMotion ? 0.62 : (time / 1800 + 0.08) % 1;
        const blockActive = blockedInbound > 0.63 && blockedInbound < 0.97;
        const redactActive = redactOutbound > 0.56 && redactOutbound < 0.94;
        const alertLevel = Math.max(
          blockActive ? mapRange(blockedInbound, 0.63, 0.97, 0.4, 1) : 0,
          redactActive ? mapRange(redactOutbound, 0.56, 0.94, 0.35, 1) : 0,
        );

        context.clearRect(0, 0, width, height);
        context.fillStyle = '#080808';
        context.fillRect(0, 0, width, height);
        context.strokeStyle = 'rgba(245, 158, 11, 0.12)';
        context.strokeRect(0.5, 0.5, width - 1, height - 1);

        for (let gx = 28; gx < width; gx += 28) {
          context.strokeStyle = 'rgba(245, 158, 11, 0.03)';
          context.beginPath();
          context.moveTo(gx + 0.5, 0);
          context.lineTo(gx + 0.5, height);
          context.stroke();
        }

        for (let gy = 28; gy < height; gy += 28) {
          context.strokeStyle = 'rgba(245, 158, 11, 0.026)';
          context.beginPath();
          context.moveTo(0, gy + 0.5);
          context.lineTo(width, gy + 0.5);
          context.stroke();
        }

        drawNodePanel(clientX, centerY, 'MCP CLIENT', 'AGENT / IDE', '#84CC16');
        drawNodePanel(
          serverX,
          centerY,
          'MCP SERVER',
          'TOOL RUNTIME',
          '#38BDF8',
        );
        drawNodePanel(
          centerX,
          hubY,
          'AETHER HUB',
          'POLICY / IDENTITY',
          '#F59E0B',
        );
        drawNodePanel(
          centerX,
          auditY,
          'AUDIT FABRIC',
          'JSONL / SIEM',
          '#F8FAFC',
        );

        drawLane(
          clientX + 40,
          inboundY,
          centerX - controlRadius - 14,
          inboundY,
          'rgba(132, 204, 22, 0.22)',
        );
        drawLane(
          centerX + controlRadius + 14,
          inboundY,
          serverX - 40,
          inboundY,
          'rgba(56, 189, 248, 0.18)',
        );
        drawLane(
          serverX - 40,
          outboundY,
          centerX + controlRadius + 14,
          outboundY,
          'rgba(248, 250, 252, 0.16)',
        );
        drawLane(
          centerX - controlRadius - 14,
          outboundY,
          clientX + 40,
          outboundY,
          'rgba(148, 163, 184, 0.14)',
        );
        drawLane(
          centerX,
          hubY + 34,
          centerX,
          centerY - controlRadius - 18,
          'rgba(245, 158, 11, 0.24)',
        );
        drawLane(
          centerX,
          centerY + controlRadius + 18,
          centerX,
          auditY - 34,
          'rgba(248, 250, 252, 0.2)',
        );

        drawPacket(
          clientX + 46 + (centerX - clientX - controlRadius - 64) * safeInbound,
          inboundY,
          '#84CC16',
          8,
        );

        drawPacket(
          serverX -
            46 -
            (serverX - centerX - controlRadius - 64) * safeOutbound,
          outboundY,
          '#F8FAFC',
          8,
        );

        const blockedProgress = clamp(
          mapRange(blockedInbound, 0, 0.72, 0, 1),
          0,
          1,
        );
        const blockedX =
          clientX +
          46 +
          (centerX - clientX - controlRadius - 70) * blockedProgress;
        drawPacket(blockedX, inboundY, '#EF4444', 10);

        const redactProgress = clamp(
          mapRange(redactOutbound, 0, 0.68, 0, 1),
          0,
          1,
        );
        const redactX =
          serverX -
          46 -
          (serverX - centerX - controlRadius - 70) * redactProgress;
        drawPacket(redactX, outboundY, '#EF4444', 10);

        const policyY =
          hubY + 34 + (centerY - hubY - controlRadius - 52) * policySync;
        drawPacket(centerX, policyY, '#F59E0B', 8);

        const auditPacketY =
          centerY +
          controlRadius +
          18 +
          (auditY - centerY - controlRadius - 52) * auditFlow;
        drawPacket(centerX, auditPacketY, '#F8FAFC', 7);

        context.save();
        context.translate(centerX, centerY);
        for (let ring = 0; ring < 3; ring += 1) {
          context.strokeStyle =
            'rgba(245, 158, 11, ' +
            (0.08 + ring * 0.045 + pulse * 0.025).toFixed(3) +
            ')';
          context.beginPath();
          context.ellipse(
            0,
            0,
            controlRadius * (1.3 + ring * 0.34),
            controlRadius * (1.02 + ring * 0.28),
            drift * (0.9 + ring * 0.16),
            0,
            Math.PI * 2,
          );
          context.stroke();
        }

        context.beginPath();
        context.moveTo(0, -controlRadius);
        context.lineTo(controlRadius * 0.86, -controlRadius * 0.42);
        context.lineTo(controlRadius * 0.72, controlRadius * 0.76);
        context.lineTo(0, controlRadius);
        context.lineTo(-controlRadius * 0.72, controlRadius * 0.76);
        context.lineTo(-controlRadius * 0.86, -controlRadius * 0.42);
        context.closePath();
        context.fillStyle =
          alertLevel > 0.02
            ? 'rgba(239, 68, 68, ' + (0.12 + alertLevel * 0.12).toFixed(3) + ')'
            : 'rgba(245, 158, 11, 0.12)';
        context.fill();
        context.strokeStyle = alertLevel > 0.02 ? '#EF4444' : '#F59E0B';
        context.lineWidth = 1.2;
        context.stroke();

        context.fillStyle = '#F8FAFC';
        context.font = '11px ' + FONT_MONO;
        context.textAlign = 'center';
        context.fillText('SENTINEL', 0, -6);
        context.font = '9px ' + FONT_MONO;
        context.fillStyle = 'rgba(248, 250, 252, 0.72)';
        context.fillText('CONTROL PLANE', 0, 17);
        context.restore();

        context.fillStyle = '#84CC16';
        context.font = '10px ' + FONT_MONO;
        context.textAlign = 'center';
        context.fillText('SAFE tools/call', width * 0.27, inboundY - 12);
        context.fillStyle = '#F8FAFC';
        context.fillText('SAFE response', width * 0.72, outboundY - 12);
        context.fillStyle = '#F59E0B';
        context.fillText('POLICY SYNC', centerX, hubY + 42);
        context.fillStyle = 'rgba(248, 250, 252, 0.8)';
        context.fillText('AUDIT STREAM', centerX, centerY + controlRadius + 10);

        if (blockActive) {
          drawStatusPill(
            centerX - controlRadius - 38,
            inboundY - 32,
            'POLICY BLOCK',
            '#EF4444',
          );
          drawBlockMark(
            centerX - controlRadius * 0.72,
            inboundY,
            11,
            'rgba(239, 68, 68, 0.92)',
          );
        }

        if (redactActive) {
          drawStatusPill(
            centerX + controlRadius + 40,
            outboundY + 34,
            'DLP REDACT',
            '#EF4444',
          );
          drawBlockMark(
            centerX + controlRadius * 0.72,
            outboundY,
            11,
            'rgba(239, 68, 68, 0.92)',
          );
        }

        context.fillStyle = 'rgba(248, 250, 252, 0.72)';
        context.font = '10px ' + FONT_MONO;
        context.textAlign = 'left';
        context.fillText('COMMUNITY: INLINE ENFORCEMENT', 16, 20);
        context.textAlign = 'right';
        context.fillText(
          'ENTERPRISE: REDACTION • IDENTITY • SIEM',
          width - 16,
          height - 14,
        );

        function drawLane(x1, y1, x2, y2, color) {
          context.strokeStyle = color;
          context.lineWidth = 1;
          context.beginPath();
          context.moveTo(x1, y1);
          context.lineTo(x2, y2);
          context.stroke();
        }

        function drawPacket(x, y, color, size) {
          context.fillStyle = color;
          context.fillRect(x - size / 2, y - size / 2, size, size);
          context.strokeStyle = 'rgba(8, 8, 8, 0.42)';
          context.strokeRect(x - size / 2, y - size / 2, size, size);
        }

        function drawNodePanel(x, y, title, subtitle, accent) {
          const panelW = 96;
          const panelH = 46;
          context.fillStyle = 'rgba(17, 17, 17, 0.96)';
          context.fillRect(x - panelW / 2, y - panelH / 2, panelW, panelH);
          context.strokeStyle = 'rgba(245, 158, 11, 0.22)';
          context.strokeRect(x - panelW / 2, y - panelH / 2, panelW, panelH);

          context.fillStyle = accent;
          context.fillRect(x - panelW / 2 + 8, y - 2, 8, 8);
          context.fillStyle = '#F8FAFC';
          context.font = '11px ' + FONT_MONO;
          context.textAlign = 'center';
          context.fillText(title, x, y - 6);
          context.fillStyle = 'rgba(248, 250, 252, 0.62)';
          context.font = '9px ' + FONT_MONO;
          context.fillText(subtitle, x, y + 12);
        }

        function drawStatusPill(x, y, label, color) {
          const padX = 8;
          const textW = label.length * 6.2;
          const pillW = textW + padX * 2;
          const pillH = 20;
          context.fillStyle = 'rgba(17, 17, 17, 0.98)';
          context.fillRect(x - pillW / 2, y - pillH / 2, pillW, pillH);
          context.strokeStyle = color;
          context.strokeRect(x - pillW / 2, y - pillH / 2, pillW, pillH);
          context.fillStyle = color;
          context.font = '10px ' + FONT_MONO;
          context.textAlign = 'center';
          context.fillText(label, x, y + 3);
        }

        function drawBlockMark(x, y, size, color) {
          context.strokeStyle = color;
          context.lineWidth = 1.4;
          context.beginPath();
          context.moveTo(x - size, y - size);
          context.lineTo(x + size, y + size);
          context.moveTo(x + size, y - size);
          context.lineTo(x - size, y + size);
          context.stroke();
        }
      },
      {
        minWidth: 240,
        minHeight: 260,
      },
    );
  }

  function startEngramCanvas(canvas) {
    const projects = [
      {
        label: 'HIVE',
        color: '#F59E0B',
        angleOffset: 0.2,
        observationCount: 3,
      },
      {
        label: 'SENTINEL',
        color: '#38BDF8',
        angleOffset: 2.1,
        observationCount: 4,
      },
      {
        label: 'NEXUS',
        color: '#A855F7',
        angleOffset: 4.15,
        observationCount: 3,
      },
    ];

    return createCanvasRuntime(
      canvas,
      function draw(context, state, delta, time) {
        const centerX = state.width * 0.5;
        const centerY = state.height * 0.5;
        const projectRadius = Math.min(state.width, state.height) * 0.28;
        const somaRadius = clamp(state.width * 0.06, 20, 28);
        const orbitTick = state.reducedMotion ? 0 : time * 0.00022;

        context.clearRect(0, 0, state.width, state.height);
        context.fillStyle = '#080808';
        context.fillRect(0, 0, state.width, state.height);

        context.strokeStyle = 'rgba(245, 158, 11, 0.14)';
        context.strokeRect(0.5, 0.5, state.width - 1, state.height - 1);

        projects.forEach(function (project, projectIndex) {
          const projectAngle = project.angleOffset + orbitTick;
          const projectX = centerX + Math.cos(projectAngle) * projectRadius;
          const projectY =
            centerY + Math.sin(projectAngle) * (projectRadius * 0.7);

          context.strokeStyle = 'rgba(245, 158, 11, 0.22)';
          context.beginPath();
          context.moveTo(centerX, centerY);
          context.lineTo(projectX, projectY);
          context.stroke();

          context.fillStyle = '#111111';
          context.beginPath();
          context.arc(projectX, projectY, 16, 0, Math.PI * 2);
          context.fill();
          context.strokeStyle = project.color;
          context.stroke();

          context.fillStyle = '#F8FAFC';
          context.font = '11px ' + FONT_MONO;
          context.textAlign = 'center';
          context.fillText(project.label, projectX, projectY + 32);

          for (
            let observationIndex = 0;
            observationIndex < project.observationCount;
            observationIndex += 1
          ) {
            const angle =
              projectAngle +
              (Math.PI * 2 * observationIndex) / project.observationCount +
              projectIndex * 0.32;
            const orbitRadius = 34 + observationIndex * 12;
            const observationX = projectX + Math.cos(angle * 1.7) * orbitRadius;
            const observationY =
              projectY + Math.sin(angle * 1.7) * orbitRadius * 0.72;
            const pulse = state.reducedMotion
              ? 0.66
              : (Math.sin(time * 0.003 + observationIndex + projectIndex) + 1) *
                0.5;
            const size = 3 + pulse * 2.4;

            context.strokeStyle = 'rgba(248, 250, 252, 0.18)';
            context.beginPath();
            context.moveTo(projectX, projectY);
            context.lineTo(observationX, observationY);
            context.stroke();

            context.fillStyle =
              'rgba(248, 250, 252, ' + (0.44 + pulse * 0.44).toFixed(3) + ')';
            context.beginPath();
            context.arc(observationX, observationY, size, 0, Math.PI * 2);
            context.fill();
          }
        });

        context.fillStyle = '#111111';
        context.beginPath();
        context.arc(centerX, centerY, somaRadius, 0, Math.PI * 2);
        context.fill();
        context.strokeStyle = '#F59E0B';
        context.stroke();
        context.fillStyle = '#F8FAFC';
        context.font = 'bold 12px ' + FONT_MONO;
        context.textAlign = 'center';
        context.fillText('SOMA', centerX, centerY + 4);
      },
      {
        minWidth: 240,
        minHeight: 260,
      },
    );
  }

  window.AetherAnimations = {
    startHeroCanvas: startHeroCanvas,
    startHiveCanvas: startHiveCanvas,
    startSentinelCanvas: startSentinelCanvas,
    startEngramCanvas: startEngramCanvas,
  };
})();
